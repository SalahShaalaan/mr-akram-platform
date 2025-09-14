// import { Button } from "@/components/ui/button";
// import biologyPatternBg from "@/public/pattern-1.png";
// import teacherAhmed from "@/public/akram-img.png";
// import Image from "next/image";

// export default function Home() {
//   return (
//     <section
//       className="relative min-h-screen flex items-center overflow-hidden"
//       dir="ltr"
//     >
//       <div className="absolute inset-0">
//         <div
//           className="absolute inset-0 opacity-20"
//           style={{
//             clipPath: "polygon(0 0, 60% 0, 45% 100%, 0 100%)",
//             backgroundImage: `url(${biologyPatternBg})`,
//             backgroundSize: "200px 200px",
//             backgroundRepeat: "repeat",
//           }}
//         />

//         <div
//           className="absolute inset-0 opacity-10"
//           style={{
//             clipPath: "polygon(0 0, 60% 0, 45% 100%, 0 100%)",
//           }}
//         >
//           <Image
//             src={biologyPatternBg}
//             alt="Pattern overlay"
//             className="opacity-50"
//             width={1000}
//             height={1000}
//             quality={100}
//           />
//         </div>

//         <div
//           className="absolute inset-0 bg-white dark:bg-slate-900"
//           style={{
//             clipPath: "polygon(60% 0, 100% 0, 100% 100%, 45% 100%)",
//           }}
//         />
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         <div className="grid lg:grid-cols-12 gap-16 items-center">
//           <div className="lg:col-span-7 text-center lg:text-right rtl">
//             <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8">
//               <span className="block text-slate-800 dark:text-slate-100 drop-shadow-sm">
//                 تعلم
//               </span>
//               <span className="block text-[#295638] relative">
//                 علم الأحياء
//                 <div className="absolute -bottom-2 right-0 w-32 h-1 bg-[#295638]/20 rounded-full" />
//               </span>
//             </h1>

//             <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed max-w-2xl">
//               <q>هنا حيث يصبح علم الاحياء أبسط مما تتصور </q>
//             </p>

//             <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start mb-16">
//               <Button
//                 size="lg"
//                 className="text-lg px-10 py-4 h-auto bg-[#295638] hover:bg-emerald-700 text-white"
//               >
//                 ابدأ رحلتك التعليمية
//               </Button>
//               <Button
//                 variant="outline"
//                 size="lg"
//                 className="text-lg px-10 py-4 h-auto border-emerald-600 text-[#295638] hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
//               >
//                 تصفح المناهج
//               </Button>
//             </div>
//           </div>

//           <div className="lg:col-span-5 relative ">
//             <div className="relative max-w-lg mx-auto">
//               <div className="absolute -top-4 -right-4 w-72 h-72 bg-emerald-100/30 dark:bg-emerald-900/20 rounded-full" />
//               <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-slate-100/40 dark:bg-slate-800/30 rounded-full" />

//               <div className="relative z-10">
//                 <div className="w-80 h-80 mx-auto rounded-full overflow-hidden border-8 border-white/60 dark:border-slate-800/60 backdrop-blur-sm shadow-2xl">
//                   <Image
//                     src={teacherAhmed}
//                     alt="أستاذ أحمد محمد - دكتوراه في علم الأحياء وخبير في التدريس"
//                     className="w-full h-full object-cover"
//                     priority
//                   />
//                 </div>

//                 <div className="absolute bottom-8 -left-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
//                   <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
//                     أسـتـاذ أكـرم مـسـلم
//                   </h3>
//                   <p className="text-slate-600 dark:text-slate-300 mb-3">
//                     معلم علوم الاحياء
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { Button } from "@/components/ui/button";
import biologyPatternBg from "@/public/pattern-1.png";
import teacherAkram from "@/public/akram-img.png";
import helloSkeletonImg from "@/public/hello-skel.png";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup immediately when component mounts
    setShowPopup(true);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {/* Development Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-500 ease-out animate-in fade-in-0 zoom-in-95">
            {/* Close Button */}
            <button
              onClick={handleClosePopup}
              className="absolute top-4 left-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors duration-200 group"
              aria-label="إغلاق النافذة"
            >
              <svg
                className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Content */}
            <div className="p-8 pt-12 text-center">
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6  flex items-center justify-center">
                <Image
                  src="/hourglass.png"
                  width={60}
                  height={60}
                  alt="Icon "
                />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                السلام عليكم
              </h2>

              {/* Message */}
              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                <p className="text-base">
                  المنصة مازالت تحت التطوير وستكون متوفرة قريباً، نشكرك على
                  الزيارة.
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleClosePopup}
                className="mt-8 w-full bg-[#295638] hover:bg-emerald-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                فهمت، شكراً لك
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-400 rounded-full animate-pulse" />
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-slate-400 rounded-full animate-pulse" />
          </div>
        </div>
      )}

      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        dir="ltr"
      >
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              clipPath: "polygon(0 0, 60% 0, 45% 100%, 0 100%)",
              backgroundImage: `url(${biologyPatternBg})`,
              backgroundSize: "200px 200px",
              backgroundRepeat: "repeat",
            }}
          />

          <div
            className="absolute inset-0 opacity-10"
            style={{
              clipPath: "polygon(0 0, 60% 0, 45% 100%, 0 100%)",
            }}
          >
            <Image
              src={biologyPatternBg}
              alt="Pattern overlay"
              className="opacity-50"
              width={1000}
              height={1000}
              quality={100}
              placeholder="blur"
            />
          </div>

          <div
            className="absolute inset-0 bg-white dark:bg-slate-900"
            style={{
              clipPath: "polygon(60% 0, 100% 0, 100% 100%, 45% 100%)",
            }}
          />
        </div>

        {/* Hello Skeleton Image - Top Center/Right */}
        <div className="absolute top-50 left-0 z-5 hidden lg:block">
          <div className="relative">
            <Image
              src={helloSkeletonImg}
              alt="Skeleton greeting - biology education mascot"
              width={300}
              height={400}
              quality={100}
              placeholder="blur"
            />
          </div>
        </div>

        {/* Original Skeleton Image - Bottom Right */}
        {/* <div className="absolute -bottom-31 right-0 z-4">
        <div className="relative">
          <Image
            src={skeletonImg}
            alt="Human skeleton anatomy"
            width={550}
            height={550}
            quality={100}
            className="transform rotate-45 opacity-80"
          />
        </div>
      </div> */}

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 text-center lg:text-right rtl">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-8 mt-24 md:mt-0">
                <div className="space-y-4">
                  <span className="block text-[#295638] relative">
                    العلوم
                    <div className="absolute -bottom-2 right-0 w-20 md:w-32 h-1 bg-[#295638]/20 rounded-full" />
                  </span>
                  <span className="block text-[#295638] relative mr-8">
                    العلوم المتكامله
                    <div className="absolute -bottom-2 right-8 w-32 h-1 bg-[#295638]/20 rounded-full" />
                  </span>
                  <span className="block text-[#295638] relative mr-16">
                    الاحياء
                    <div className="absolute -bottom-2 right-0 w-32 h-1 bg-[#295638]/20 rounded-full" />
                  </span>
                </div>
              </h1>

              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed max-w-2xl">
                <q>هنا حيث تصبح العلوم أبسط مما تتصور </q>
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start mb-16">
                <Button
                  size="lg"
                  className="text-lg px-10 py-4 h-auto bg-[#295638] hover:bg-emerald-700 text-white transition-all duration-300 hover:scale-105"
                >
                  ابدأ رحلتك التعليمية
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-10 py-4 h-auto border-emerald-600 text-[#295638] hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-300 hover:scale-105"
                >
                  تصفح المناهج
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative max-w-lg mx-auto">
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-emerald-100/30 dark:bg-emerald-900/20 rounded-full animate-pulse" />
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-slate-100/40 dark:bg-slate-800/30 rounded-full animate-pulse" />

                <div className="relative z-10">
                  <div className="w-80 h-80 mx-auto rounded-full overflow-hidden border-8 border-white/60 dark:border-slate-800/60 backdrop-blur-sm shadow-2xl transition-transform duration-300 hover:scale-105">
                    <Image
                      src={teacherAkram}
                      alt="أستاذأكرم محمود "
                      className="w-full h-full object-cover"
                      priority
                      placeholder="blur"
                    />
                  </div>

                  <div className="absolute bottom-8 -left-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl transition-transform duration-300 hover:scale-105">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                      أستاذ أكرم مسلم
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-3">
                      معلم علوم الاحياء
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
