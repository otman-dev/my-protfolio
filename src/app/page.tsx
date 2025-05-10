'use client';

import Image from "next/image";
import NavigationDots from "@/components/NavigationDots";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <NavigationDots />
      
      {/* Header Section */}
      <header id="header" className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center relative overflow-hidden min-h-[90vh] flex items-center justify-center">
        {/* Enhanced background with animated gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 dark:from-blue-500/20 dark:via-purple-500/20 dark:to-blue-500/20 animate-gradient-x"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent)]"></div>
        </div>

        <div className="relative z-10 w-full">
          <div className="mb-8 sm:mb-12 animate-fade-in">
            {/* Profile Image with enhanced animation */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 sm:mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-1 bg-white dark:bg-gray-900 rounded-full"></div>
              <div className="absolute inset-2 rounded-full overflow-hidden">
                <Image
                  src="/Profile_photo.jpg"
                  alt="Otman Mouhib"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 animate-fade-in-delay-200">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-300 dark:to-white animate-gradient-x">
                Otman Mouhib
              </span>
            </h1>

            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 animate-fade-in-delay-400">
              <span className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm sm:text-base">
                Computer Engineer
              </span>
              <span className="px-3 sm:px-4 py-1 sm:py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 rounded-full text-sm sm:text-base">
                AI & Embedded Systems
              </span>
              <span className="px-3 sm:px-4 py-1 sm:py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 rounded-full text-sm sm:text-base">
                Full-Stack & Data Engineering
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 animate-fade-in-delay-600">
            <a
              href="mailto:Otman.Mouhib@univ-nantes.fr"
              className="group flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              <span className="text-lg group-hover:rotate-12 transition-transform duration-300">📧</span>
              <span className="font-medium">Email Me</span>
            </a>
            <button className="group flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <span className="text-lg group-hover:rotate-12 transition-transform duration-300">💾</span>
              <span className="font-medium">Download CV</span>
            </button>
            <button className="group flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <span className="text-lg group-hover:rotate-12 transition-transform duration-300">🔗</span>
              <span className="font-medium">LinkedIn</span>
            </button>
            <button className="group flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <span className="text-lg group-hover:rotate-12 transition-transform duration-300">🖥️</span>
              <span className="font-medium">GitHub</span>
            </button>
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      <section id="summary" className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="absolute -left-2 sm:-left-4 top-0 w-6 sm:w-8 h-6 sm:h-8 text-3xl sm:text-4xl opacity-20">❝</div>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-light px-4 sm:px-0">
            I'm a polyvalent engineer with a foundation in AI research, IoT systems, full-stack development, and data engineering. My focus is on building systems that are not only intelligent but reliable, scalable, and usable. I approach problems holistically — from neural networks to dashboards — mastering each layer with depth and purpose.
          </p>
          <div className="absolute -right-2 sm:-right-4 bottom-0 w-6 sm:w-8 h-6 sm:h-8 text-3xl sm:text-4xl opacity-20">❞</div>
        </div>
      </section>

      {/* What I Build Section */}
      <section className="container mx-auto px-6 py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <h2 className="text-4xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          What I Build
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Web & Data Engineering */}
          <div className="group bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-800">
            <div className="text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300">📊</div>
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Web & Data Engineering
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[80px]">
              Developed secure full-stack applications and real-time dashboards. Built data pipelines for internal monitoring and competition platforms.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">
              <strong className="block mb-2">Technologies:</strong>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'MongoDB', 'Streamlit', 'Power BI', 'Tailwind', 'REST', 'MQTT'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI & Predictive Systems */}
          <div className="group bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-800">
            <div className="text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🤖</div>
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              AI & Predictive Systems
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[80px]">
              Created and optimized ML models for research in temporal predictability on multicore processors.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">
              <strong className="block mb-2">Technologies:</strong>
              <div className="flex flex-wrap gap-2">
                {['PyTorch', 'LSTM', 'Quantile Regression', 'ARM Cortex-A53', 'Pandas'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Embedded & IoT Systems */}
          <div className="group bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-800">
            <div className="text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300">📡</div>
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Embedded & IoT Systems
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[80px]">
              Designed end-to-end automation using ESP32 and MQTT, including OTA updates, sensor integration, and cloud sync.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800">
              <strong className="block mb-2">Technologies:</strong>
              <div className="flex flex-wrap gap-2">
                {['ESP32', 'Arduino', 'MQTT', 'OTA', 'Sensor Buses'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Overview */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          Experience
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {/* LS2N Experience */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              🔬 LS2N, Nantes
            </h3>
            <p className="text-gray-600 dark:text-gray-400 italic mb-2">
              Research Intern – AI predictability for multicore systems
            </p>
          </div>
          
          {/* Atlantic Dunes Experience */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              🌍 Atlantic Dunes, Tangier
            </h3>
            <p className="text-gray-600 dark:text-gray-400 italic mb-2">
              IoT automation & smart agriculture systems
            </p>
          </div>

          {/* Nokia Experience */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              📦 Nokia (Remote)
            </h3>
            <p className="text-gray-600 dark:text-gray-400 italic mb-2">
              PO extraction via OCR/NLP and internal dashboarding
            </p>
          </div>

          {/* URCompetition Experience */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              🏁 URCompetition
            </h3>
            <p className="text-gray-600 dark:text-gray-400 italic mb-2">
              Internal full-stack event platform with real-time scoring
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          Technical Skills
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">👨‍💻</span> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'C++', 'JavaScript', 'Bash'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">🌐</span> Web Dev
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'React', 'Tailwind', 'MongoDB'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">📊</span> Data/Big Data
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Pandas', 'Power BI', 'Streamlit', 'MongoDB'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">🔌</span> Embedded/IoT
              </h3>
              <div className="flex flex-wrap gap-2">
                {['ESP32', 'MQTT', 'OTA', 'Arduino'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">🤖</span> ML/AI
              </h3>
              <div className="flex flex-wrap gap-2">
                {['PyTorch', 'LSTM', 'NER', 'OCR'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-xl">🛠️</span> Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Azure DevOps', 'AWS VPC'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Certifications
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            'Power BI – Dashboards',
            'Data Analysis with Python',
            'MongoDB Basics',
            'Streamlit ML Apps',
            'Azure ML Pipelines',
            'AWS VPC',
            'Blockchain Basics',
            'Azure DevOps Boards'
          ].map((cert) => (
            <div key={cert} className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group">
              <p className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{cert}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Languages & Extras */}
      <section className="container mx-auto px-6 py-12 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Languages & Extras
        </h2>
        <div className="max-w-3xl mx-auto space-y-8 text-center">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Languages</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              <span className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full mr-2 mb-2 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                🇫🇷 French (fluent)
              </span>
              <span className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full mr-2 mb-2 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                🇬🇧 English (fluent)
              </span>
              <span className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full mb-2 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                🇲🇦 Arabic (native)
              </span>
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {['Teamwork', 'Agile Methods', 'Mentorship', 'Documentation'].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personal Statement */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="relative">
            <div className="absolute top-0 left-0 transform -translate-x-4 -translate-y-4 text-4xl text-gray-200 dark:text-gray-700">❝</div>
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed italic relative z-10">
              I design with care, code with intent, and build with a systems mindset. From AI labs to IoT farms, I bring ideas into reliable execution.
            </p>
            <div className="absolute bottom-0 right-0 transform translate-x-4 translate-y-4 text-4xl text-gray-200 dark:text-gray-700">❞</div>
          </blockquote>
        </div>
      </section>

      {/* Call-to-Action Footer */}
      <footer className="container mx-auto px-6 py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
            Let's talk.
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Interested in a profile that blends innovation, engineering discipline, and versatility?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:Otman.Mouhib@univ-nantes.fr"
              className="group flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              <span className="text-xl group-hover:rotate-12 transition-transform duration-300">📩</span>
              <span className="font-medium">Email Me</span>
            </a>
            <button className="group flex items-center gap-2 px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <span className="text-xl group-hover:rotate-12 transition-transform duration-300">📄</span>
              <span className="font-medium">Download CV</span>
            </button>
            <button className="group flex items-center gap-2 px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <span className="text-xl group-hover:rotate-12 transition-transform duration-300">🔗</span>
              <span className="font-medium">LinkedIn</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
