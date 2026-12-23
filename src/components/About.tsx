import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-gray-500 tracking-widest uppercase">
            About Me
          </span>
          <div className="w-6 h-px bg-gray-600 mt-2" />
        </motion.div>

        {/* First Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 mb-24 lg:mb-32">
          <motion.div {...fadeInUp} className="order-2 lg:order-1">
            <img
              src="https://zawpijbqdofhblcpwlky.supabase.co/storage/v1/object/sign/images/WhatsApp%20Image%202026-12-23%20at%202.49.56%20PM%20(1).jpeg?token=eyJraWQiOiJlNDA3MTMxOS1hZjE4LTQyZGEtOTgzYS1iZjJmMDkzYzRmNjMiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvV2hhdHNBcHAgSW1hZ2UgMjAyNi0xMi0yMyBhdCAyLjQ5LjU2IFBNICgxKS5qcGVnIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5ODAyNTAzNCwiZXhwIjoxODI5NTYxMDM0fQ.wkb-otEP6d8JuvnlJt3M2nEh51K4SmStPAjFhbyCSWy3FAqAN2sV8TmFBVzRmgoprdYliPKs49_JpLW7amHpFg"
              alt="Early work - Street photography"
              className="w-full h-auto grayscale"
            />
            <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
              THE CREATIVE JOURNEY — BEHIND THE LENS / BEYOND THE FRAME
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="order-1 lg:order-2 flex items-center"
          >
            <p className="text-base lg:text-lg text-gray-300 leading-relaxed">
              Behind the camera is a creator driven by curiosity, creativity,
              and a passion for visual storytelling. From exploring the art of
              filmmaking to creating compelling brand campaigns, Mallu Broc has
              built his journey through hands-on experience in videography,
              content creation, and social media management. For him, every
              frame is an opportunity to tell a story, and every idea is a
              chance to create something memorable.
            </p>
          </motion.div>
        </div>

        {/* Quote Block */}
        <motion.div {...fadeInUp} className="mb-24 lg:mb-32">
          <h2 className="font-display text-[8vw] lg:text-section leading-none tracking-tight text-gray-300">
            "CREATING STORIES.
            <br />
            <span className="text-white underline underline-offset-8">
              REACHING 117K+
            </span>
            <br />
            AND CONNECTING
            <br />
            THROUGH VISUALS."
          </h2>
          <p className="mt-6 text-sm text-gray-500 tracking-widest uppercase">
            CONTENT CREATOR
            <br />
            FILMMAKER & VIDEOGRAPHER
          </p>
        </motion.div>

        {/* Second Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 mb-24 lg:mb-32">
          <motion.div {...fadeInUp} className="flex items-center lg:text-right">
            <p className="text-base lg:text-lg text-gray-300 leading-relaxed">
              From creating short films to producing content for brands, Mallu
              Broc has built his journey through videography, editing and social
              media. Along the way, he's collaborated with diverse brands, met
              incredible creative minds and turned ideas into visual stories.
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
          >
            <img
              src="https://zawpijbqdofhblcpwlky.supabase.co/storage/v1/object/sign/images/End-of-Season%20Puma%20Storefront.png?token=eyJraWQiOiJlNDA3MTMxOS1hZjE4LTQyZGEtOTgzYS1iZjJmMDkzYzRmNjMiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvRW5kLW9mLVNlYXNvbiBQdW1hIFN0b3JlZnJvbnQucG5nIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5ODAyNTg4NCwiZXhwIjoxODI5NTYxODg0fQ.yqNnBBhLNAkE3_Xt1Q3oj_tcwEx-fI8gj3m0OJs1d2uHcZC7SUqqTLfOZUNFU0tnhUKdp1lWGzHVMvfZbgGZaA"
              alt="Magnum Photos Office"
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
            />
            <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
              - THE ART OF SEEING — KERALA / INDIA
            </p>
          </motion.div>
        </div>

        {/* Third Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
          <motion.div {...fadeInUp}>
            <img
              src="https://zawpijbqdofhblcpwlky.supabase.co/storage/v1/object/sign/images/Sporty%20Portrait%20in%20the%20Woodland.png?token=eyJraWQiOiJlNDA3MTMxOS1hZjE4LTQyZGEtOTgzYS1iZjJmMDkzYzRmNjMiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvU3BvcnR5IFBvcnRyYWl0IGluIHRoZSBXb29kbGFuZC5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk4MDI1OTE0LCJleHAiOjE4Mjk1NjE5MTR9.U-HaDIUaJMzZv56zC2_-_WPbT_3W86TzlAW37AGJhJYKmUMU4WNNnKY1PiYqAoRUzLEXd7lNHCypeR8MVItakQ"
              alt="Bruce shooting for National Geographic"
              className="w-full h-auto grayscale"
            />
            <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
              - VISUAL STORYTELLING — BEYOND BOUNDARIES
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="flex items-center"
          >
            <p className="text-base lg:text-lg text-gray-300 leading-relaxed">
              From brand campaigns to short films, Mallu Broc continued
              expanding his creative journey through videography, editing and
              social media. Working with brands across different industries, he
              built his own visual identity, collaborated with creative teams
              and eventually stepped into independent content creation.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
