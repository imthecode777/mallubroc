import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export function Education() {
  return (
    <section id="education" className="section-padding bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-gray-500 tracking-widest uppercase">
            Background
          </span>
          <div className="w-6 h-px bg-gray-600 mt-2" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
        >
          EDUCATION
        </motion.h2>

        {/* Education Items */}
        <div className="space-y-16 lg:space-y-24">
          {/* MIT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
            <motion.div {...fadeInUp}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJRqebY_VZtJoVNR8jcd8Q7DTpBpgyQEb-7xZBCm9-ash5ZDdM8xzzIUF7&s=10"
                alt="MIT Campus"
                className="w-full h-auto grayscale"
              />
              <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
                Dr. Palpu College of Arts and Science
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: 0.2 }}
              className="flex items-center"
            >
              <div>
                <h3 className="text-xl lg:text-2xl font-light text-white mb-4">
                  Bachelor of Arts in English
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4 text-sm lg:text-base">
                  Exploring language, literature and storytelling, building a
                  deeper appreciation for expression, creativity and
                  communication.
                </p>
                <p className="text-sm text-gray-500">2024 — 2028</p>
                <a
                  href="https://share.google/05dvrFkbnCONwqPSQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-gray-800 px-4 py-2 text-[10px] font-medium tracking-widest text-gray-300 transition-colors hover:border-gray-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <MapPin size={14} aria-hidden="true" />
                  VIEW COLLEGE LOCATION
                </a>
              </div>
            </motion.div>
          </div>

          {/* Parsons */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
            <motion.div {...fadeInUp}>
              <img
                src="https://media.istockphoto.com/id/2228412366/vector/clean-vintage-certificate-of-appreciation-template-for-company-multipurpose-award.jpg?s=612x612&w=0&k=20&c=DNpMadtFC6z3UGGCGQwmKyM3UDm4kF8twudmOFigzOA="
                alt="KELTRON SEO and Digital Marketing with AI Certificate"
                className="w-full h-auto grayscale"
              />
              <p className="mt-4 text-xs text-gray-500 tracking-widest uppercase">
                KELTRON — Kerala State Electronics Development Corporation
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: 0.2 }}
              className="flex items-center"
            >
              <div>
                <h3 className="text-xl lg:text-2xl font-light text-white mb-4">
                  SEO & Digital Marketing with AI
                </h3>

                <p className="text-gray-400 leading-relaxed mb-4 text-sm lg:text-base">
                  Completed professional training in SEO, digital marketing,
                  social media strategies and AI-powered content optimization.
                </p>

                <p className="text-sm text-gray-500">2026 · 120 HOURS</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "SEO",
                    "Digital Marketing",
                    "AI Tools",
                    "Social Media Marketing",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href="https://drive.google.com/file/d/1Z9Onocld_Hnx48kBxx6ISclFeAQuWPcw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-gray-800 px-4 py-2 text-[10px] font-medium tracking-widest text-gray-300 transition-colors hover:border-gray-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  VIEW CERTIFICATE ↗
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
