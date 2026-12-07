import React, { forwardRef } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StyleKey } from '@/lib/postcard-styles';
import { isLightHex, splitMessageToParagraphs } from '@/lib/physical-postcard-generator';
import logoListosikUrl from '@/assets/logo-listosik.png';

export interface PhysicalFrontDesignData {
  mode: 'photo' | 'ai-generation';
  style: StyleKey | null;
  imageUrl: string | null;
  caption: string;
  prompt: string;
  useFrame?: boolean;
}

export interface PhysicalBackDesignData {
  selectedColor: string;
  personalMessage: string;
}

export type PhysicalPreviewView = 'front' | 'inside' | 'back';

interface PhysicalPostcardPreviewProps {
  frontData: PhysicalFrontDesignData;
  backData: PhysicalBackDesignData;
  view?: PhysicalPreviewView;
  size?: 'large' | 'compact';
  isGeneratingMessage?: boolean;
}

function splitCaptionTo2Lines(caption: string): string[] {
  const words = caption.trim().split(/\s+/);
  if (words.length <= 1) return [caption.trim()];
  const midPoint = Math.ceil(words.length / 2);
  return [
    words.slice(0, midPoint).join(' '),
    words.slice(midPoint).join(' ')
  ].filter(line => line.length > 0);
}

export const PhysicalPostcardPreview = forwardRef<HTMLDivElement, PhysicalPostcardPreviewProps>(
  ({ frontData, backData, view = 'front', size = 'large', isGeneratingMessage = false }, ref) => {
    const bgColor = backData.selectedColor || '#E8B878';
    const isLight = isLightHex(bgColor);

    // 1. FRONT COVER (88 x 166 mm)
    const frontCover = (
      <div className="relative w-full h-full bg-white rounded-xl overflow-hidden shadow-lg ring-1 ring-black/10">
        {frontData.imageUrl ? (
          <>
            {frontData.mode === 'photo' && frontData.useFrame ? (
              <div className="relative w-full h-full bg-white overflow-hidden">
                <img
                  src={frontData.imageUrl}
                  alt="Postcard front"
                  className="absolute object-cover"
                  style={{
                    zIndex: 1,
                    left: '5.2%',
                    top: '3.5%',
                    width: '90%',
                    height: '93.5%'
                  }}
                />
                {frontData.caption && (
                  <div className="absolute bottom-[4.5%] left-[5.2%] right-[4.8%]" style={{ zIndex: 2 }}>
                    <div className="bg-black/60 backdrop-blur-sm py-2.5 px-3">
                      <div className={cn(
                        "text-white text-center font-bold uppercase leading-tight tracking-wide",
                        size === 'large' ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                      )}>
                        {splitCaptionTo2Lines(frontData.caption).map((line, index) => (
                          <div key={index}>{line}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <img
                  src="/frames/elegant-frame.png?v=5"
                  alt="Frame"
                  className="absolute inset-0 w-full h-full object-fill pointer-events-none"
                  style={{ zIndex: 3 }}
                />
              </div>
            ) : (
              <>
                <img
                  src={frontData.imageUrl}
                  alt="Postcard front"
                  className="w-full h-full object-cover"
                />
                {frontData.caption && frontData.mode === 'photo' && (
                  <div className="absolute bottom-6 left-3 right-3 z-20">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg py-2.5 px-3">
                      <p className={cn(
                        "text-white text-center font-bold uppercase leading-snug",
                        size === 'large' ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                      )}>
                        {frontData.caption}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground font-medium text-sm">Лицьова обкладинка</p>
              <p className="text-xs text-muted-foreground">Складана музична листівка</p>
            </div>
          </div>
        )}
      </div>
    );

    // 2. INSIDE LEFT PAGE (Matching color + Personal Message)
    const insideLeftPage = (
      <div
        className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6"
        style={{ backgroundColor: bgColor }}
      >
        {isGeneratingMessage ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className={cn(
              "h-6 w-6 animate-spin",
              isLight ? "text-gray-900/70" : "text-white/70"
            )} />
            <p className={cn(
              "text-xs text-center",
              isLight ? "text-gray-900/70" : "text-white/70"
            )}>
              Генеруємо привітання...
            </p>
          </div>
        ) : backData.personalMessage ? (
          <div className="text-center max-w-[190px]">
            {splitMessageToParagraphs(backData.personalMessage).map((paragraph, index) => (
              <p
                key={index}
                className={cn(
                  "leading-snug",
                  isLight ? "text-gray-900" : "text-white",
                  index > 0 && "mt-3"
                )}
                style={{
                  fontFamily: "'Bebas Neue Cyrillic', 'Bebas Neue', sans-serif",
                  fontSize: size === 'large' ? '13px' : '11px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase'
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <p className={cn(
            "text-xs sm:text-sm italic text-center",
            isLight ? "text-gray-900/70" : "text-white/70"
          )}>
            Ваше особисте привітання
          </p>
        )}
      </div>
    );

    // 3. INSIDE RIGHT PAGE (Matching color + Musical motif + Centered Under-Paper Play Button)
    const insideRightPage = (
      <div
        className="relative w-full h-full overflow-hidden flex items-center justify-center"
        style={{ backgroundColor: bgColor }}
      >
        {/* Warm radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0) 68%)'
              : 'radial-gradient(circle at 50% 50%, rgba(255,230,180,0.32) 0%, rgba(255,230,180,0) 68%)'
          }}
        />

        {/* Decorative musical staff SVG */}
        <svg
          viewBox="0 0 200 380"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
          fill="none"
        >
          {[-12, -6, 0, 6, 12].map((offset, idx) => (
            <path
              key={idx}
              d={`M ${35 + offset} 330 C ${175 + offset} 250, ${25 + offset} 130, ${155 + offset} 50`}
              stroke={isLight ? 'rgba(120,75,30,0.38)' : 'rgba(255,240,210,0.46)'}
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {/* Floating musical notes positioned cleanly away from center button */}
        <span
          className="absolute top-[18%] left-[24%] text-base sm:text-lg select-none opacity-80 -rotate-12 pointer-events-none"
          style={{ color: isLight ? 'rgba(90,50,15,0.72)' : 'rgba(255,245,225,0.85)' }}
        >
          ♪
        </span>
        <span
          className="absolute top-[15%] right-[22%] text-sm sm:text-base select-none opacity-80 rotate-12 pointer-events-none"
          style={{ color: isLight ? 'rgba(90,50,15,0.72)' : 'rgba(255,245,225,0.85)' }}
        >
          ♫
        </span>
        <span
          className="absolute bottom-[22%] left-[22%] text-sm sm:text-base select-none opacity-80 -rotate-6 pointer-events-none"
          style={{ color: isLight ? 'rgba(90,50,15,0.72)' : 'rgba(255,245,225,0.85)' }}
        >
          ♫
        </span>
        <span
          className="absolute bottom-[18%] right-[24%] text-base sm:text-lg select-none opacity-80 rotate-12 pointer-events-none"
          style={{ color: isLight ? 'rgba(90,50,15,0.72)' : 'rgba(255,245,225,0.85)' }}
        >
          ♪
        </span>

        {/* Centered Under-Paper Push Button (exact 50%/50% center) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[35%] aspect-square rounded-full flex items-center justify-center shadow-sm"
          style={{
            backgroundColor: isLight ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.14)',
            border: `1.5px solid ${isLight ? 'rgba(90,50,15,0.45)' : 'rgba(255,245,225,0.58)'}`,
          }}
        >
          <div
            className="w-[74%] h-[74%] rounded-full border border-dashed flex items-center justify-center"
            style={{
              borderColor: isLight ? 'rgba(90,50,15,0.42)' : 'rgba(255,245,225,0.52)',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-[46%] h-[46%] translate-x-[1px]"
              fill={isLight ? '#5A320F' : '#FFF5E1'}
            >
              <polygon points="7,5 20,12 7,19" />
            </svg>
          </div>
        </div>

        {/* Instruction label neatly below the centered button */}
        <span
          className="absolute top-[64%] left-1/2 -translate-x-1/2 z-10 font-bold uppercase tracking-wider text-center whitespace-nowrap select-none"
          style={{
            fontSize: size === 'large' ? '9px' : '7.5px',
            color: isLight ? 'rgba(65,36,12,0.86)' : 'rgba(255,245,225,0.92)',
          }}
        >
          НАТИСНИ, ЩОБ ПОЧУТИ
        </span>
      </div>
    );

    // 4. BACK COVER (Boutique inner frame + centered Lystosyk logo + clean footer)
    const backInk = isLight ? 'rgba(82, 42, 54, 0.80)' : 'rgba(255, 240, 232, 0.88)';
    const backInkSubtle = isLight ? 'rgba(82, 42, 54, 0.62)' : 'rgba(255, 240, 232, 0.72)';
    const backFrameColor = isLight ? 'rgba(82, 42, 54, 0.28)' : 'rgba(255, 240, 232, 0.30)';

    const backCover = (
      <div
        className="relative w-full h-full rounded-xl overflow-hidden shadow-lg ring-1 ring-black/10 flex flex-col items-center justify-between py-6 px-4 select-none"
        style={{ backgroundColor: bgColor }}
      >
        {/* Subtle warm center glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 68%)'
              : 'radial-gradient(circle at 50% 45%, rgba(255,240,225,0.24) 0%, rgba(255,240,225,0) 68%)',
          }}
        />

        {/* Delicate inner boutique border (~5.3mm uniform margin) */}
        <div
          className="absolute left-[6%] right-[6%] top-[3.2%] bottom-[3.2%] rounded-lg pointer-events-none"
          style={{ border: `1px solid ${backFrameColor}` }}
        />

        {/* Top spacer for optical centering around 45% */}
        <div className="h-2" />

        {/* Center: Official Lystosyk logo + divider + tagline */}
        <div className="relative z-10 flex flex-col items-center w-full -mt-4">
          <img
            src={logoListosikUrl}
            alt="Листосик"
            className="w-[62%] h-auto object-contain drop-shadow-sm"
          />
          <div
            className="w-[22%] h-[1px] my-3"
            style={{ backgroundColor: backFrameColor }}
          />
          <p
            className="text-[7px] sm:text-[7.5px] font-semibold uppercase tracking-wider text-center leading-tight px-2"
            style={{ color: backInkSubtle }}
          >
            Музична листівка з власною піснею
          </p>
        </div>

        {/* Minimalist boutique footer */}
        <div className="relative z-10 text-center leading-tight pb-2">
          <p
            className="text-[9px] font-bold tracking-[0.18em] uppercase"
            style={{ color: backInk }}
          >
            LYSTOSYK.COM
          </p>
          <p
            className="text-[6.5px] font-medium uppercase tracking-widest mt-0.5"
            style={{ color: backInkSubtle }}
          >
            Створено з любов&apos;ю
          </p>
        </div>
      </div>
    );

    if (view === 'inside') {
      // Open book spread: 2 pages side-by-side (each 88x166 -> combined 176x166)
      return (
        <div
          ref={ref}
          className="w-full max-w-lg mx-auto aspect-[176/166] rounded-xl overflow-hidden shadow-xl ring-1 ring-black/15 grid grid-cols-2 relative"
        >
          <div className="relative h-full border-r border-black/15">
            {insideLeftPage}
          </div>
          <div className="relative h-full">
            {insideRightPage}
          </div>
          {/* Center fold spine shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-4"
            style={{
              background: 'linear-gradient(90deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.22) 50%, rgba(255,255,255,0.08) 100%)'
            }}
          />
        </div>
      );
    }

    return (
      <div ref={ref} className="w-full max-w-[230px] mx-auto aspect-[88/166]">
        {view === 'front' ? frontCover : backCover}
      </div>
    );
  }
);

PhysicalPostcardPreview.displayName = 'PhysicalPostcardPreview';
