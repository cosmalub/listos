import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Music, Sparkles, RefreshCw, HeadphonesIcon, TestTube, ArrowRight, Mic, Palette } from 'lucide-react';
import { MusicVariantCard } from './MusicVariantCard';
import { MusicStyleSelector } from './MusicStyleSelector';
import { MusicStyle } from '@/lib/music-styles';
import { supabase } from '@/integrations/supabase/client';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { posthog } from '@/providers/PostHogProvider';

interface MusicVariant {
  id: string;
  title: string;
  description: string;
  audioUrl?: string;
  duration?: number;
  style: string;
}

interface MusicGenerationProps {
  lyrics: string;
  onVariantSelected: (variant: MusicVariant) => void;
  onRequestSpecialist: () => void;
  onContinueWithoutSong?: () => void;
  onBackToLyrics?: () => void;
  recommendedStyles?: MusicStyle[];
  maxDuration?: number;
}

export const MusicGeneration: React.FC<MusicGenerationProps> = ({
  lyrics,
  onVariantSelected,
  onRequestSpecialist,
  onContinueWithoutSong,
  onBackToLyrics,
  recommendedStyles,
  maxDuration
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [variants, setVariants] = useState<MusicVariant[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<MusicVariant | null>(null);
  const [generationAttempt, setGenerationAttempt] = useState(0);
  const [isTestMode, setIsTestMode] = useState(false);
  const [generationMethod, setGenerationMethod] = useState<'elevenlabs' | 'suno'>('suno');
  const [sunoModel, setSunoModel] = useState<'V6' | 'V6_MINI' | 'V6_WILD'>('V6');
  const [analyzedParams, setAnalyzedParams] = useState<any>(null);
  const [pendingTaskId, setPendingTaskId] = useState<string | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [showChoiceDialog, setShowChoiceDialog] = useState(false);
  const [showStylePicker, setShowStylePicker] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Load analyzed parameters from sessionStorage
  useEffect(() => {
    const storedParams = sessionStorage.getItem('music-parameters');
    if (storedParams) {
      try {
        const params = JSON.parse(storedParams);
        setAnalyzedParams(params);
        console.log('Loaded analyzed music parameters:', params);
      } catch (error) {
        console.error('Failed to parse stored music parameters:', error);
      }
    }
  }, []);

  // Auto-check pending task status every 8 seconds
  useEffect(() => {
    if (!pendingTaskId) return;

    const checkStatus = async () => {
      setIsCheckingStatus(true);
      try {
        const { data, error } = await supabase.functions.invoke('check-music-status', {
          body: { taskId: pendingTaskId }
        });

        if (error) {
          console.error('Error checking status:', error);
          return;
        }

        if (data?.status === 'failed') {
          console.error('Music generation task failed:', data.error);
          setPendingTaskId(null);
          setGenerationError(data.error || 'Не вдалося згенерувати пісню. Спробуйте ще раз.');
          return;
        }

        if (data?.status === 'completed' && data.variants) {
          // Перевіряємо, що ВСІ варіанти мають audioUrl
          const allVariantsReady = data.variants.every((v: MusicVariant) => v.audioUrl);

          if (allVariantsReady) {
            console.log('Music ready:', data.variants.length, 'variants');
            setVariants(data.variants);
            setPendingTaskId(null);
            setGenerationError(null);
            setGenerationAttempt(prev => (prev === 0 ? 1 : prev));
            setIsTestMode(data.variants?.some((v: MusicVariant) => v.title?.includes('(Test)')) || false);
          } else {
            console.log('Waiting for all variants to have audioUrl...',
              data.variants.filter((v: MusicVariant) => !v.audioUrl).length, 'variants still pending');
          }
        }
      } catch (error) {
        console.error('Status check error:', error);
      } finally {
        setIsCheckingStatus(false);
      }
    };

    // Wait 5s on first check so Kie.ai finishes queuing, then poll every 8s
    const initialTimer = setTimeout(checkStatus, 5000);
    const interval = setInterval(checkStatus, 8000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [pendingTaskId]);

  // Start generation only when both lyrics and analyzedParams are ready
  useEffect(() => {
    if (lyrics && analyzedParams) {
      console.log('Starting generation with lyrics and analyzedParams');
      startGeneration();
    }
  }, [lyrics, analyzedParams]);

  const startGeneration = async () => {
    setIsGenerating(true);
    setGenerationError(null);
    setPendingTaskId(null);
    setVariants([]);

    try {
      console.log('Starting music generation with lyrics:', lyrics.substring(0, 100) + '...');
      console.log('Method:', generationMethod, 'Model:', sunoModel);
      console.log('Analyzed params:', analyzedParams);

      const functionName = generationMethod === 'suno' ? 'generate-music-suno' : 'generate-music';

      // Prepare request body with analyzed parameters
      const requestBody: any = {
        lyrics: lyrics,
        model: generationMethod === 'suno' ? sunoModel : undefined,
        duration: generationMethod === 'suno' && maxDuration ? maxDuration : undefined
      };

      // Add analyzed parameters if available
      if (analyzedParams) {
        requestBody.style = analyzedParams.style;
        requestBody.title = analyzedParams.title;
        requestBody.vocalGender = analyzedParams.vocalGender;
        requestBody.styleWeight = analyzedParams.styleWeight;
        requestBody.weirdnessConstraint = analyzedParams.weirdnessConstraint;
        requestBody.audioWeight = analyzedParams.audioWeight;
        requestBody.negativeTags = analyzedParams.negativeTags;
      }

      const response = await supabase.functions.invoke(functionName, {
        body: requestBody
      });

      if (response.error) {
        let detailedMessage = response.error.message || 'Failed to generate music';
        try {
          const ctx = (response.error as any).context;
          if (ctx && typeof ctx.json === 'function') {
            const errJson = await ctx.json();
            if (errJson?.error) detailedMessage = errJson.error;
          }
        } catch {
          // ignore body parse failure
        }
        console.error('Supabase function error:', detailedMessage, response.error);
        throw new Error(detailedMessage);
      }

      const data = response.data;

      // Async task created - hand off to client polling
      if (data?.status === 'pending' && data.taskId) {
        console.log('Music generation pending, taskId:', data.taskId);
        setPendingTaskId(data.taskId);
        setGenerationAttempt(prev => prev + 1);
        setIsGenerating(false);
        return;
      }

      if (!data?.success) {
        console.error('Music generation failed:', data?.error);
        throw new Error(data?.error || 'Failed to generate music');
      }

      console.log('Music generation successful:', data.variants?.length || 0, 'variants');
      setVariants(data.variants || []);
      setGenerationAttempt(prev => prev + 1);

      // Check if any variant has "Test" in title to detect test mode
      setIsTestMode(data.variants?.some((v: MusicVariant) => v.title?.includes('(Test)')) || false);

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Не вдалося створити пісню';
      console.error('Music generation error:', message);
      setGenerationError(message);
      setVariants([]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    if (generationAttempt >= 2) {
      return;
    }

    // Re-analyze lyrics to get new parameters for variation
    setIsGenerating(true);
    try {
      console.log('Re-analyzing lyrics for regeneration...');
      const { data: analysisData, error: analysisError } = await supabase.functions.invoke('analyze-lyrics-for-music', {
        body: { lyrics }
      });

      if (analysisError) {
        console.error('Analysis error during regeneration:', analysisError);
        // Continue with existing params if analysis fails
      } else if (analysisData) {
        console.log('New parameters from re-analysis:', analysisData);
        setAnalyzedParams(analysisData);
        // Update sessionStorage with new params
        sessionStorage.setItem('music-parameters', JSON.stringify(analysisData));
      }
    } catch (error) {
      console.error('Error during re-analysis:', error);
      // Continue with existing params if analysis fails
    }
    setIsGenerating(false);

    // Start generation with new or existing params
    await startGeneration();
  };

  const handleRegenerateWithFeedback = async (feedback: string) => {
    if (generationAttempt >= 2) {
      return;
    }

    // Re-analyze lyrics to get new parameters for variation with feedback
    setIsGenerating(true);
    try {
      console.log('Re-analyzing lyrics for regeneration with feedback...');
      const { data: analysisData, error: analysisError } = await supabase.functions.invoke('analyze-lyrics-for-music', {
        body: { lyrics, feedback }
      });

      if (analysisError) {
        console.error('Analysis error during regeneration:', analysisError);
        // Continue with existing params if analysis fails
      } else if (analysisData) {
        console.log('New parameters from re-analysis:', analysisData);
        setAnalyzedParams(analysisData);
        // Update sessionStorage with new params
        sessionStorage.setItem('music-parameters', JSON.stringify(analysisData));
      }
    } catch (error) {
      console.error('Error during re-analysis:', error);
      // Continue with existing params if analysis fails
    }
    setIsGenerating(false);

    // Start generation with new or existing params
    await startGeneration();
  };

  const handleVariantSelect = (variant: MusicVariant) => {
    setSelectedVariant(variant);

    // Трекаємо вибір музики
    posthog.capture('music_generated', {
      variant_id: variant.id,
      style: variant.style,
      generation_attempt: generationAttempt
    });

    onVariantSelected(variant);
  };

  const handleCheckStatus = async () => {
    if (!pendingTaskId) return;

    setIsCheckingStatus(true);
    try {
      const { data, error } = await supabase.functions.invoke('check-music-status', {
        body: { taskId: pendingTaskId }
      });

      if (error) {
        console.error('Error checking status:', error);
        throw new Error(error.message || 'Failed to check status');
      }

      if (data.status === 'pending') {
        console.log('Still pending...');
        return;
      }

      if (data.status === 'completed' && data.variants) {
        // Перевіряємо, що ВСІ варіанти мають audioUrl
        const allVariantsReady = data.variants.every((v: MusicVariant) => v.audioUrl);

        if (allVariantsReady) {
          console.log('Music ready:', data.variants.length, 'variants');
          setVariants(data.variants);
          setPendingTaskId(null);
          setIsTestMode(data.variants?.some((v: MusicVariant) => v.title?.includes('(Test)')) || false);
        } else {
          console.log('Waiting for all variants to have audioUrl...',
            data.variants.filter((v: MusicVariant) => !v.audioUrl).length, 'variants still pending');
        }
      }
    } catch (error) {
      console.error('Status check error:', error);
    } finally {
      setIsCheckingStatus(false);
    }
  };


  // Check if DEV_MODE is enabled by looking for it in window object
  const DEV_MODE = typeof window !== 'undefined' && (window as any).DEV_MODE === true;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Dev Mode: Method Selection */}
      {DEV_MODE && !isGenerating && variants.length === 0 && (
        <Card className="border-orange-200 bg-orange-50/50 dark:bg-orange-950/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TestTube className="h-4 w-4" />
              Dev Mode: Music Generation Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Метод генерації</Label>
              <RadioGroup value={generationMethod} onValueChange={(value: 'elevenlabs' | 'suno') => setGenerationMethod(value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="suno" id="suno" />
                  <Label htmlFor="suno" className="font-normal cursor-pointer">
                    Suno AI (Рекомендовано) - Краща якість, довші треки
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="elevenlabs" id="elevenlabs" />
                  <Label htmlFor="elevenlabs" className="font-normal cursor-pointer">
                    ElevenLabs - Швидша генерація
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {generationMethod === 'suno' && (
              <div className="space-y-2">
                <Label>Suno Model</Label>
                <Select value={sunoModel} onValueChange={(value: 'V6' | 'V6_MINI' | 'V6_WILD') => setSunoModel(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="V6">V6 - Флагманська модель (Рекомендовано)</SelectItem>
                    <SelectItem value="V6_MINI">V6 Mini - Швидша та легша генерація</SelectItem>
                    <SelectItem value="V6_WILD">V6 Wild - Креативне експериментальне звучання</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Show analyzed parameters in Dev Mode */}
            {analyzedParams && (
              <div className="space-y-2 mt-4 pt-4 border-t border-orange-200">
                <Label className="text-xs font-semibold">Проаналізовані параметри AI:</Label>
                <div className="text-xs space-y-1 font-mono bg-background/50 p-3 rounded-md">
                  <div><span className="text-muted-foreground">Стиль:</span> <span className="font-semibold">{analyzedParams.style || 'auto'}</span></div>
                  <div><span className="text-muted-foreground">Назва:</span> <span className="font-semibold">{analyzedParams.title || 'auto'}</span></div>
                  {maxDuration && (
                    <div><span className="text-muted-foreground">Макс. тривалість:</span> <span className="font-semibold">{maxDuration} сек</span></div>
                  )}
                  {analyzedParams.vocalGender && (
                    <div><span className="text-muted-foreground">Вокал:</span> <span className="font-semibold">{analyzedParams.vocalGender}</span></div>
                  )}
                  {analyzedParams.styleWeight !== undefined && (
                    <div><span className="text-muted-foreground">Вага стилю:</span> <span className="font-semibold">{analyzedParams.styleWeight}/100</span></div>
                  )}
                  {analyzedParams.weirdnessConstraint !== undefined && (
                    <div><span className="text-muted-foreground">Експериментальність:</span> <span className="font-semibold">{analyzedParams.weirdnessConstraint}/100</span></div>
                  )}
                  {analyzedParams.audioWeight !== undefined && (
                    <div><span className="text-muted-foreground">Баланс вокал/інструменти:</span> <span className="font-semibold">{analyzedParams.audioWeight}/100</span></div>
                  )}
                  {analyzedParams.negativeTags && analyzedParams.negativeTags.length > 0 && (
                    <div><span className="text-muted-foreground">Небажані елементи:</span> <span className="font-semibold">{analyzedParams.negativeTags.join(', ')}</span></div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Generation Status - Single unified animation */}
      {(isGenerating || (pendingTaskId && variants.length === 0)) && (
        <Card className="border-border bg-muted/20">
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Loader2 className="h-12 w-12 animate-spin text-foreground" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-semibold">Листосик створює пісню на основі ваших слів...</p>
                <p className="text-sm text-muted-foreground max-w-md">
                  Створення якісної пісні потребує трохи часу. Зазвичай це займає 2-4 хвилини. Працюємо над вашим шедевром...
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error State with Retry */}
      {generationError && !isGenerating && !pendingTaskId && variants.length === 0 && (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardContent className="p-6 text-center space-y-4">
            <div className="space-y-1">
              <p className="text-base font-semibold text-destructive">
                Не вдалося створити мелодію з першого разу
              </p>
              <p className="text-xs text-muted-foreground break-words max-w-lg mx-auto">
                {generationError}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button onClick={() => startGeneration()} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Спробувати ще раз
              </Button>
              {recommendedStyles && recommendedStyles.length > 0 && (
                <Button variant="outline" onClick={() => setShowStylePicker(true)} className="gap-2">
                  <Palette className="h-4 w-4" />
                  Обрати інший стиль
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Variants Display */}
      {variants.length > 0 && !isGenerating && (
        <div className="space-y-4 animate-fade-in">
          {isTestMode && (
            <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <TestTube className="h-4 w-4" />
              <AlertDescription>
                <strong>Тестовий режим:</strong> Генерується 1 варіант з вокалом тривалістю 60 секунд для економії кредитів під час тестування.
              </AlertDescription>
            </Alert>
          )}
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">Оберіть один варіант, щоб продовжити:</p>
            <p className="text-sm text-muted-foreground">
              Спроба {generationAttempt} з 2 {isTestMode ? '• Тестовий режим' : ''}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {variants.map((variant) => (
              <MusicVariantCard
                key={variant.id}
                variant={variant}
                isSelected={selectedVariant?.id === variant.id}
                onSelect={() => handleVariantSelect(variant)}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            {generationAttempt < 2 ? (
              <Button
                variant="outline"
                onClick={() => setShowChoiceDialog(true)}
                className="w-full sm:w-auto"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Перегенерувати
              </Button>
            ) : (
              <div className="w-full text-center space-y-3">
                <p className="text-sm font-medium text-muted-foreground">
                  Оберіть один із варіантів вище, або продовжте створення листівки
                </p>
                {onContinueWithoutSong && (
                  <Button
                    onClick={onContinueWithoutSong}
                    className="w-full sm:w-auto sm:min-w-[250px]"
                  >
                    Продовжити далі
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Style Picker (shown when user chooses "Стиль") */}
      {showStylePicker && (
        <div className="space-y-4 animate-fade-in">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Оберіть новий стиль</h3>
            <p className="text-sm text-muted-foreground">
              Виберіть стиль і пісня буде перегенерована
            </p>
          </div>
          <MusicStyleSelector
            recommendedStyles={recommendedStyles || []}
            onStyleSelected={async (style) => {
              setShowStylePicker(false);
              setIsGenerating(true);
              setVariants([]);

              // Update params with new style
              const newParams = {
                ...analyzedParams,
                style: style.style,
                vocalGender: style.vocalGender
              };
              setAnalyzedParams(newParams);
              sessionStorage.setItem('music-parameters', JSON.stringify(newParams));

              // Start generation with new style
              await startGeneration();
            }}
            onBack={() => setShowStylePicker(false)}
          />
        </div>
      )}

      {/* Choice Dialog: Слова або Стиль */}
      <Dialog open={showChoiceDialog} onOpenChange={setShowChoiceDialog}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Що не сподобалось?</DialogTitle>
            <DialogDescription>
              Оберіть, що ви хочете змінити
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-6">
            <Button
              variant="outline"
              className="h-24 flex flex-col gap-2"
              onClick={() => {
                setShowChoiceDialog(false);
                if (onBackToLyrics) {
                  onBackToLyrics();
                }
              }}
            >
              <Mic className="h-8 w-8" />
              <span className="font-medium">Слова</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 flex flex-col gap-2"
              onClick={() => {
                setShowChoiceDialog(false);
                setShowStylePicker(true);
              }}
            >
              <Palette className="h-8 w-8" />
              <span className="font-medium">Стиль</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
};