import { MessageCircleHeart, Music, PackageCheck } from "lucide-react";
import { ProductFormatCards } from "@/components/product/product-format-cards";

const STEPS = [
   {
      num: "01",
      icon: MessageCircleHeart,
      title: "Розповідаєш історію",
      description: "Відповідаєш на 2–3 легких питання Листосика в чаті — кому листівка, який привід і які деталі важливі.",
   },
   {
      num: "02",
      icon: Music,
      title: "Пісня та дизайн за 3 хвилини",
      description: "Студія миттєво створює унікальну пісню з твоїми словами та обкладинку з твого фото чи ілюстрації.",
   },
   {
      num: "03",
      icon: PackageCheck,
      title: "Друк і доставка Новою поштою",
      description: "Ми виготовляємо листівку в обраному форматі та надсилаємо по Україні за 1–2 дні.",
   },
];

export function UnifiedFlowExperiment() {
   return (
      <section className="pt-24 pb-24 bg-white overflow-hidden">
         <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto space-y-16">

               {/* Block 1: Intro */}
               <div className="text-center space-y-5">
                  <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                     Як працює Листосик?
                  </h2>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                     Процес створення однаковий і займає 3 хвилини — а далі ти просто обираєш, як саме твоя пісня зазвучить у руках близької людини.
                  </p>
               </div>

               {/* Block 2: Clean 3-step process strip (no heavy videos) */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {STEPS.map((step) => {
                     const Icon = step.icon;
                     return (
                        <div
                           key={step.num}
                           className="relative bg-gradient-to-b from-[#FAFAFF] to-white rounded-2xl p-6 border border-[#E6E6FA] shadow-sm flex flex-col items-center text-center"
                        >
                           <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6A5ACD]/15 to-[#FF85A2]/15 text-[#6A5ACD] mb-4">
                              <Icon className="w-6 h-6" />
                           </div>
                           <span className="text-xs font-bold uppercase tracking-widest text-[#9370DB] mb-1">
                              Крок {step.num}
                           </span>
                           <h3 className="text-lg font-bold text-gray-900 mb-2">
                              {step.title}
                           </h3>
                           <p className="text-sm text-gray-600 leading-relaxed">
                              {step.description}
                           </p>
                        </div>
                     );
                  })}
               </div>

               {/* Block 3: Два фізичні формати листівки з фото */}
               <div className="space-y-10 pt-2">
                  <div className="text-center space-y-4">
                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight tracking-tight">
                        Обери формат своєї листівки
                     </h2>
                     <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        В обох форматах — твоя персональна пісня, дизайн та друк. Різниця лише у способі, як вона звучить.
                     </p>
                  </div>

                  <ProductFormatCards qrOrderSource="homepage-product-qr" />
               </div>

            </div>
         </div>
      </section>
   );
}
