import { motion } from 'framer-motion'
export default function Portfolio() {
  const technologies = {
  Backend: [
    { name: 'Laravel', level: 'Advanced' },
    { name: 'PHP', level: 'Strong' },
    { name: 'MySQL', level: 'Strong' },
    { name: 'SQL', level: 'Strong' },
    { name: 'REST API', level: 'Learning' }
  ],

  Frontend: [
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'HTML', level: 'Advanced' },
    { name: 'CSS', level: 'Intermediate' },
    { name: 'Tailwind CSS', level: 'Intermediate' },
    { name: 'React', level: 'Learning' }
  ],

  Tools: [
    { name: 'Git', level: 'Comfortable' },
    { name: 'GitHub', level: 'Comfortable' },
    { name: 'VS Code', level: 'Advanced' },
    { name: 'Postman', level: 'Learning' },
    { name: 'Laragon', level: 'Comfortable' }
  ]
}

  const projects = [
  {
    title: 'Inventory Management System with POS',
    description:
      'Developed a full inventory management system with point-of-sale functionality using Laravel. Implemented inventory tracking, sales management, authentication, reporting, and database integration.',
    stack: 'Laravel, PHP, MySQL, Tailwind CSS',
    status: 'Completed',
    features: [
      'Inventory Tracking',
      'POS Integration',
      'Authentication',
      'Sales Reporting'
    ],
    github: 'https://github.com/Earonmaranan'
  },

  {
    title: 'Quality Assurance Module — StuSearch System',
    description:
      "Contributed to the development of the Quality Assurance module for Batangas State University's StuSearch System. Built backend features using Laravel including CSV processing, queue job handling, validation systems, and database-driven workflows for efficient academic record management.",
    stack: 'Laravel, Queue Jobs, SQL, JavaScript',
    status: 'Internship Project',
    features: [
      'CSV Import/Export',
      'Queue Jobs',
      'Validation System',
      'Database Workflows'
    ],
    github: 'https://github.com/Earonmaranan'
  }
]

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white font-sans">
      <div className="absolute inset-0 overflow-hidden">

      <div className="absolute top-[-10rem] left-[-5rem] w-[30rem] h-[30rem] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-10rem] right-[-5rem] w-[35rem] h-[35rem] bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="absolute top-[40%] left-[50%] w-[25rem] h-[25rem] bg-indigo-500/10 rounded-full blur-3xl"></div>

    </div>
    <div className="relative z-10">
      <nav className="sticky top-0 z-50 backdrop-blur-2xl border-b border-white/10 bg-black/70">
  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
    <h1 className="text-xl font-bold">
      Earon.dev
    </h1>

    <div className="flex gap-6 text-sm text-gray-300">
      <a href="#about" className="hover:text-white transition">
        About
      </a>

      <a href="#projects" className="hover:text-white transition">
        Projects
      </a>

      <a href="#skills" className="hover:text-white transition">
        Skills
      </a>

      <a href="#contact" className="hover:text-white transition">
        Contact
      </a>
    </div>
  </div>
</nav>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-gray-500 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto px-6 py-24"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">
                LARAVEL DEVELOPER INTERN
              </p>

              <h1 className="text-6xl md:text-8xl font-bold leading-tight">
                Ernest Aaron
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">M. Maranan</span>
              </h1>

              <p className="mt-8 text-gray-300 text-lg leading-relaxed max-w-xl">
                Developer focused on building practical web applications using
                Laravel, SQL, and modern frontend technologies. Experienced in
                system development, database handling, queue jobs, and backend
                functionality for academic and business platforms.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <a
                  href="https://github.com/Earonmaranan"
                  target="_blank"
                  className="px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/ernest-aaron-maranan-ab65973b3"
                  target="_blank"
                  className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white hover:text-black transition"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />

                <img
                  src="/profile.jpg"
                  alt="Ernest Maranan"
                  className="relative w-80 h-80 object-cover rounded-[2rem] border border-white/10 shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 hover:border-white/20 transition">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-sm tracking-[0.2em] text-gray-500 mb-4">
            CISCO NETWORKING ACADEMY
          </p>

          <h3 className="text-3xl font-bold leading-tight">
            Cisco Data Analytics Essentials
          </h3>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Earned certification in foundational data analytics concepts including
            data handling, visualization, analytical thinking, and business-driven
            insights through Cisco Networking Academy.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">

            <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-300">
              Data Analytics
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-300">
              Cisco Certified
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-300">
              Visualization
            </span>

          </div>
        </div>

        <div className="flex flex-col items-center gap-6">

          <iframe
            src="https://www.credly.com/embedded_badge/514adefb-464f-45a4-9273-7e52539f3934"
            width="200"
            height="230"
            frameBorder="0"
            scrolling="no"
            title="Cisco Badge"
            className="rounded-2xl"
          ></iframe>

          <a
            href="https://www.credly.com/badges/514adefb-464f-45a4-9273-7e52539f3934/public_url"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
          >
            Verify Credential
          </a>

        </div>

      </div>

    </div>
      </section>

      <section id="skills" className="max-w-6xl mx-auto px-6 py-24">

        <div className="mb-16">
          <p className="text-gray-400 tracking-[0.2em] text-sm">
            TECHNOLOGIES
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Technical Skills & Tools
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {Object.entries(technologies).map(([category, items]) => (

            <div
              key={category}
              className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 hover:border-cyan-400/20 transition"
            >

              <h3 className="text-2xl font-semibold mb-8">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">

                {items.map((tech) => (

                  <div
                    key={tech.name}
                    className="group relative min-w-[110px] h-[56px] flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-cyan-400/30 transition duration-300"
                  >

                    <div className="transition duration-300 group-hover:-translate-y-4 group-hover:opacity-0">
                      <p className="text-gray-200 text-sm font-medium">
                        {tech.name}
                      </p>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300">

                      <p className="text-cyan-300 text-sm font-medium">
                        {tech.level}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </section>

      <section id="projects" className="border-t border-white/10 border-b border-white/10 bg-white/5">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="mb-14">
            <p className="text-gray-400 tracking-[0.2em] text-sm">
              PROJECTS
            </p>
            <h2 className="text-4xl font-bold mt-2">
              Featured Development Work
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group rounded-[2rem] border border-white/10 bg-black/40 p-8 hover:border-cyan-400/30 hover:bg-white/[0.03] transition duration-300"
              >

                <div className="flex items-center justify-between mb-6">

                  <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-300 text-sm border border-cyan-400/20">
                    {project.status}
                  </span>

                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>

                </div>

                <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-300 transition">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 flex-wrap">

                  <div className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                    {project.stack}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    className="px-5 py-2 rounded-xl bg-white text-black font-medium hover:scale-105 transition"
                  >
                    View GitHub
                  </a>

                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-gray-400 tracking-[0.2em] text-sm">
              ABOUT ME
            </p>

            <h2 className="text-4xl font-bold mt-2 mb-6">
              Building systems that solve real problems.
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              I am a Laravel developer intern passionate about backend
              development and database-driven applications. I enjoy developing
              systems that improve workflows, automate processes, and create
              efficient user experiences.
            </p>
          </div>

          <div id="contact" className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold mb-8">Contact</h3>

            <div className="space-y-6 text-gray-300">

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <a
                  href="mailto:ernestaaronm@email.com"
                  className="hover:text-white transition"
                >
                  ernestaaronm@email.com
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">GitHub</p>
                <a
                  href="https://github.com/Earonmaranan"
                  className="hover:text-white transition"
                >
                  github.com/Earonmaranan
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/ernest-aaron-maranan-ab65973b3"
                  className="hover:text-white transition"
                >
                  linkedin.com/in/ernest-aaron-maranan-ab65973b3
                </a>
              </div>
                <div className="pt-4">
                  <p className="inline-flex items-center gap-2 text-sm text-green-400">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Available for Internship and Junior Developer Opportunities
                  </p>
                </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-white/10 py-8 mt-20">
  <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

    <p className="text-gray-500 text-sm">
      © 2026 Ernest Aaron M. Maranan. All rights reserved.
    </p>

    <div className="flex gap-6 text-sm text-gray-400">

      <a
        href="https://github.com/Earonmaranan"
        target="_blank"
        className="hover:text-white transition"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/ernest-aaron-maranan-ab65973b3"
        target="_blank"
        className="hover:text-white transition"
      >
        LinkedIn
      </a>

    </div>

  </div>

</footer>
    </div>
</div>
  );
}
