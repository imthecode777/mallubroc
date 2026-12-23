import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image - Responsive */}
      <div className="absolute inset-0 w-full h-full">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="https://zawpijbqdofhblcpwlky.supabase.co/storage/v1/object/sign/images/Cinematic%20Monochrome%20Woodland%20Portrait.png?token=eyJraWQiOiJlNDA3MTMxOS1hZjE4LTQyZGEtOTgzYS1iZjJmMDkzYzRmNjMiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvQ2luZW1hdGljIE1vbm9jaHJvbWUgV29vZGxhbmQgUG9ydHJhaXQucG5nIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5ODAzNjkwNSwiZXhwIjoxODI5NTcyOTA1fQ.sCWrH100WmOVvAXXWCTiAXSxBX40BVDKKmbuznT4WtXoQ62gOLH3Z5JpLKLrkXwyZO8QcnX3E7yMQRbQak8pnw"
          />
          <img
            src="/hero-image.png"
            alt="Bruce Banner"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end md:items-center pb-32 md:pb-0 px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="w-full max-w-5xl">
          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display leading-none tracking-tighter text-[15vw] sm:text-[12vw] md:text-hero">
              <span className="block text-white">I'M</span>
              <span className="block text-white">AROMAL S.</span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 md:mt-8 text-sm sm:text-base text-white/80 max-w-sm md:max-w-md leading-relaxed"
            >
              With 117K+ followers and collaborations across leading brands,
              Aromal S brings stories to life through filmmaking, videography
              and creative content.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
