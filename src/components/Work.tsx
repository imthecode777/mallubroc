import { motion } from 'framer-motion'

const experiences = [
  {
    title: "Social Media Manager & Videographer",
    company: "Gulf Mobiles",
    image:
      "https://zawpijbqdofhblcpwlky.supabase.co/storage/v1/object/sign/images/gulfmobs.jpeg?token=eyJraWQiOiJlNDA3MTMxOS1hZjE4LTQyZGEtOTgzYS1iZjJmMDkzYzRmNjMiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvZ3VsZm1vYnMuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTgwMzYyNTIsImV4cCI6MTgyOTU3MjI1Mn0.4brFaiQcn2sEzpdCTkZt-hNuu6Zpbu7D70QitMfFG7S-E0XwbDUU1PMWTUwgUtju6QZIbE4Md5VQPbf_s__94A",
    imageAlt: "Gulf Mobiles brand content production",
    location: "Kadakkal, Kollam",
    period: "2025 — Present",
    description:
      "Managing social media presence and producing engaging visual content through videography and creative storytelling.",
    link: "https://www.instagram.com/gulf_mobiles__/",
    skills: ["Social Media Management", "Videography", "Content Creation"],
  },
  {
    title: "Social Media Manager & Videographer",
    company: "Mobile World Kadakkal",
    image:
      "https://lh3.googleusercontent.com/grass-cs/AL4_8WhiaH8iy6MnDaRbClms9KaOgKcJ-JapqWuBFw_ocUFWgtsGd8x1Lc44lEpUeTOGPZ3rGOlbf-M7ZJrayzBC7tFSorH1PybBMI3iGIOa2wX1TWmshdV4OwELipxKI6fO_NkRjJSLsd1SaTM=s1360-w1360-h1020-rw",
    imageAlt: "Mobile World promotional content",
    location: "Kadakkal, Kollam",
    period: "2025 — Present",
    description:
      "Creating promotional videos and managing digital content to strengthen brand presence across social platforms.",
    link: "https://www.instagram.com/mobile_world_kdl/",
    skills: ["Social Media Management", "Brand Videography", "Video Editing"],
  },
  {
    title: "Social Media Manager & Videographer",
    company: "Ithal Fashions",
    image:
      "https://content.jdmagicbox.com/v2/comp/kollam/f5/9999px474.x474.230804000055.z4f5/catalogue/ithal-fashions-kadakkal-kollam-women-boutiques-bkf43ezxqv.jpg",
    imageAlt: "Ithal Fashions fashion content production",
    location: "Kadakkal, Kollam",
    period: "2026 — Present",
    description:
      "Producing fashion-focused visual content and managing social media to showcase collections and brand identity.",
    link: "https://www.instagram.com/boutiqueithal/",
    skills: [
      "Fashion Videography",
      "Social Media Management",
      "Creative Direction",
    ],
  },
  {
    title: "Videographer, Editor & Social Media Manager",
    company: "CYHIVE",
    image:
      "https://scontent-iad3-1.cdninstagram.com/v/t51.75761-19/499290524_17842202325500616_8818289955615605264_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=GJyRwh3IQp9zY2M-ABAC3Ur_22B6bvEnAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=YCMjtx9q0iEQ7kNvwFFxRcM&_nc_oc=Adrt7_2GisY66wrM4OTZzCD1Y0ZIBiw2Fvo1M99Ng8HwKeIEgpotjqhP4mZk-RqQFWcpjUaJmUaGFJW0MEewfwMa&_nc_zt=24&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_gid=Ks6_Ev5iSL0PalEsgqaJeQ&_nc_ss=7339b&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQWQ-AVRaLAgMpdWPyeQ86RMhYNYbROIa1f29JBeCmXaLA&oe=6B315987",
    imageAlt: "CYHIVE promotional content",
    location: "Kerala, India",
    period: "2026 · 4 Months",
    description:
      "Creating visual content, editing videos and managing social media to deliver engaging digital experiences.",
    link: "https://www.instagram.com/cyhiv_e/",
    skills: ["Videography", "Video Editing", "Social Media Management"],
  },
  {
    title: "Videographer, Editor & Social Media Manager",
    company: "Cafe X8",
    image:
      "https://scontent.cdninstagram.com/v/t51.2885-19/491468303_1054701906526377_4823669520803082369_n.jpg?_nc_cat=104&ig_cache_key=GA82Sx2pgHvsPr8DAIGwWE3fHfFCbkULAAAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy41MjkuQzMifQ%3D%3D&_nc_ohc=vGR60A4RYdUQ7kNvwHMLlzR&_nc_oc=AdpbivfxjKa8H0U6-pzs5Cp-tEW3WaANyP4djp-B-99MqRW1ASIwGjof7VUsAsabSCY&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_ss=7339b&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQV65oLcMfkppCC06CAHs5FWoXG-dulkWf33T0eYXwqqbw&oe=6B318068",
    imageAlt: "Cafe X8 promotional video production",
    location: "Kerala, India",
    period: "2026 · 6 Months",
    description:
      "Producing creative promotional videos, handling post-production and managing social media content.",
    link: "https://www.instagram.com/cafe_x8_/",
    skills: ["Food Videography", "Video Editing", "Social Media Management"],
  },

  {
    title: "Brand Videographer & Content Creator",
    company: "BuildHub",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDnZVd0zYzpCHLauTrWXePg31mzkt5N4Em6W0kEGpJew&s=10",
    imageAlt: "BuildHub promotional content",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Created promotional visual content for BuildHub, showcasing its brand through engaging videography and creative storytelling.",
    link: "https://www.instagram.com/reel/DaDRgSzyFxp/?gwpx=b3o1bzZuNnZ6NHE1",
    skills: ["Brand Videography", "Video Editing", "Visual Storytelling"],
  },
  {
    title: "Brand Content Creator",
    company: "VI Promoter",
    image:
      "https://images.livemint.com/img/2020/09/07/original/Logo_Color_1599462534815_1599462543247.png",
    imageAlt: "VI Promoter brand campaign",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Produced creative promotional content to present the brand through engaging digital visuals.",
    link: "https://www.instagram.com/reel/DY3wn0tS_IZ/?dmpr=MXZhdW4zdGVpcGZ5dQ==",
    skills: ["Content Creation", "Videography", "Creative Direction"],
  },
  {
    title: "Brand Videographer",
    company: "Meubel Furniture",
    image:
      "https://meubelfurniture.in/cdn/shop/files/DSC00443_JPG_800x800_crop_center.jpg?v=1779514260",
    imageAlt: "Meubel Furniture promotional visuals",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Created visual content highlighting furniture, products and brand aesthetics.",
    link: "https://www.instagram.com/reel/DfE96z0y6ic/?bqrl=YTgyOGFrOGg4NnE0",
    skills: ["Product Videography", "Video Editing", "Visual Storytelling"],
  },
  {
    title: "Brand Content Creator",
    company: "Pittappilli",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9YVidXCrALxAQWwuQeZeuIxHHF55l-CNdVFCRasAoyOMW_8yAbLLAF_E&s=10",
    imageAlt: "Pittappilli promotional campaign",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Produced promotional content showcasing the brand through creative visual storytelling.",
    link: "https://www.instagram.com/reel/DfMrSQnywOg/?fqnt=MTBuYW1od3JlbG55eA==",
    skills: ["Brand Videography", "Content Creation", "Video Editing"],
  },
  {
    title: "Brand Content Creator",
    company: "Junk Company",
    image:
      "https://scontent-ams2-1.cdninstagram.com/v/t51.82787-19/862927475_17971345431172275_8123299093712118541_n.jpg?_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=GHM6bzOzlI-s19g-AA2j9pR8wbtwbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=RS5DDGfi5LQQ7kNvwGDfE1P&_nc_oc=AdowXqrNwqtZto-Li1xe74Z9hMIpryLM39yTbaLGHVx6NClommE8r3sRP36TXEWCQ_8&_nc_zt=24&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=M-SU4OGdvAD2jjqBe_kqEQ&_nc_ss=7339b&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQVRM4YZf8BWXEM1AocuElHdKJY3fCojMm1ku0o2loOKlw&oe=6B315903",
    imageAlt: "Junk Company brand content",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Developed engaging visual content to showcase the brand and its identity.",
    link: "https://www.instagram.com/reel/DfE96z0y6ic/?bqrl=YTgyOGFrOGg4NnE0",
    skills: ["Content Creation", "Creative Direction", "Videography"],
  },
  {
    title: "Brand Videographer",
    company: "House Studio",
    image:
      "https://scontent-iad6-1.cdninstagram.com/v/t51.82787-19/823465958_17918514837476343_60681771712055181_n.jpg?_nc_cat=108&_nc_map=urlgen_bucketless&ig_cache_key=GOYXFTH3U8pXy6g-AI0HPfe-ldcAbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy45NTMuQzMifQ%3D%3D&_nc_ohc=yMGDr27kHw4Q7kNvwG-mnmD&_nc_oc=Adpk4weXUAWHS_QcFjCs_OEF9xt7I8YATgmgI4ZSO7kn-73H8J8MkTsww7oFhjA0uPwRy5IhMwvMHjYPF0pa_9nX&_nc_zt=24&_nc_ht=scontent-iad6-1.cdninstagram.com&_nc_gid=oyBxfciFKAJpupm8HFUPnA&_nc_ss=7339b&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQXVhiF3VFW_INvp8oSmnfMo1o4Nl2Rlg8RKEf9A86wRVA&oe=6B318D96",
    imageAlt: "House Studio promotional content",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Created visual content highlighting the brand's creative identity and offerings.",
    link: "https://www.instagram.com/reel/DgxFUSzOE0V/?cnvx=MTJ5bDY5bjFlcXRxMw==",
    skills: ["Videography", "Visual Storytelling", "Video Editing"],
  },
  {
    title: "Food & Hospitality Videographer",
    company: "Dar-ul Mandi Restaurant",
    image:
      "https://content3.jdmagicbox.com/v2/comp/hyderabad/z4/040pxx40.xx40.180830172058.m9z4/catalogue/dar-al-mandi-madhapur-hyderabad-restaurants-15w8l8k8jt.jpg",
    imageAlt: "Dar-ul Mandi Restaurant food promotion",
    location: "Kerala, India",
    period: "Brand Collaboration",
    description:
      "Produced promotional food and restaurant visuals designed to showcase the dining experience.",
    link: "https://www.instagram.com/reel/DhCUSdFSg7X/?evlk=MXd6MWVwZGE4MmVlYQ==",
    skills: ["Food Videography", "Content Creation", "Video Editing"],
  },

  {
    title: "Videographer & Filmmaker",
    company: "BC Media",
    image:
      "https://scontent.cdninstagram.com/v/t51.82787-19/729580761_18092148281458189_6009097699826404634_n.jpg?_nc_cat=107&ig_cache_key=GNmEfCsNPoqHtkZAABoNxTqFmmRTbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=DNjusKIQduEQ7kNvwGH1wn8&_nc_oc=AdriE3tGP6evxM9rZ_WpafpncAUWP59ocgmELX4aqWRiaR4imzd8TIk5cCF1vqIdjJI&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=Q57t0zUtnAUWIJvsWIbSYg&_nc_ss=7339b&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQXBPo0NLwCQHluxo_uV98vQCJMQXxMgT6eUc1Srk2HZiQ&oe=6B317B4E",
    imageAlt: "Behind the scenes of filmmaking and video production",
    location: "Kerala, India",
    period: "Professional Experience",
    description:
      "Worked on video production and short films, contributing to visual storytelling and cinematic content.",
    link: "https://www.instagram.com/_bc__media_?jplx=bTZjY2Iyc2pobXN2",
    skills: [
      "Cinematic Filmmaking",
      "Videography",
      "Visual Storytelling",
      "Video Editing",
    ],
  },
  {
    title: "Promotional Videographer",
    company: "District by Zomato",
    image: "https://cdn.99gift.in/Q3pqt9VK4ka7rtGZLPu4jKqil4JJgWHNtE1QaOS6.jpg",
    imageAlt: "Promotional video production for District by Zomato",
    location: "Kilimanoor, Trivandrum",
    period: "Brand Collaboration",
    link: "https://www.instagram.com/reel/DfW39GRSC1C/?cnvx=MWVtOWdsMTJyZ3h6dQ==",
    description:
      "Created cinematic promotional content for District by Zomato, bringing experiences to life through engaging visuals and creative storytelling.",
    skills: [
      "Brand Videography",
      "Cinematic Filmmaking",
      "Creative Direction",
      "Visual Storytelling",
      "Video Editing",
    ],
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 1, ease: 'easeOut' }
}

export function Work() {
  return (
    <section id="work" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div {...fadeInUp} className="mb-16">
          <span className="text-sm text-gray-500 tracking-widest uppercase">Career</span>
          <div className="w-6 h-px bg-gray-600 mt-2" />
        </motion.div>

        <motion.h2
          {...fadeInUp}
          className="font-display text-[10vw] lg:text-section leading-none tracking-tight mb-16 lg:mb-24"
        >
          WORK<br />EXPERIENCE
        </motion.h2>

        {/* Experiences */}
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company + exp.period}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.1 }}
              className="group border-t border-gray-800 py-8 md:py-12 lg:py-14"
            >
              <div className="grid grid-cols-1 items-center gap-6 md:gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
                <div className="aspect-[4/3] overflow-hidden rounded-[26px]">
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>

                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="text-xs tracking-widest uppercase text-gray-500">
                      {exp.company}
                    </p>
                    <p className="text-xs tracking-widest text-gray-600">
                      {exp.period}
                    </p>
                  </div>
                  <h3 className="mt-2 text-xl font-light text-white md:text-2xl lg:text-3xl">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{exp.location}</p>
                  <p className="mb-5 mt-4 text-sm leading-relaxed text-gray-400 lg:text-base">
                    {exp.description}
                  </p>
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${exp.company} work on YouTube`}
                    className="inline-flex min-h-10 items-center rounded-full border border-gray-800 px-4 py-2 text-[10px] font-medium tracking-widest text-gray-300 transition-colors hover:border-gray-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    VIEW THIS ↗
                  </a>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-500"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
          <div className="border-t border-gray-800" />
        </div>
      </div>
    </section>
  )
}
