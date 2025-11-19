// QA_Engineer_Portfolio.jsx
// Single-file React component portfolio for a Professional QA Engineer
// TailwindCSS utility classes used (assumes Tailwind is configured)
// Uses framer-motion and lucide-react for subtle animations/icons
// Default export is the main component. Replace placeholder data (NAME, BIO, EXPERIENCE, PROJECTS, CONTACT).

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, DownloadCloud, Github, Linkedin } from 'lucide-react';

export default function Portfolio() {
  const NAME = 'Sai'; // replace with your name
  const TITLE = 'Professional QA Engineer';
  const BIO = `I build reliable, scalable test automation and help teams ship higher-quality software. 1 year experience in QA automation, manual testing, API test automation, and dashboard testing. Skilled with Selenium, TestNG, Java, Postman, SQL, and CI/CD.`;

  const experience = [
    {
      role: 'QA Automation Engineer',
      company: 'KriSanTec (Example)',
      range: 'Jul 2024 — Present',
      bullets: [
        'Built and maintained Selenium + TestNG automation suites for regression testing.',
        'Integrated automated tests into CI pipeline (GitHub Actions).',
        'Authored reproducible API tests with Postman and Rest-Assured.'
      ]
    },
    {
      role: 'Manual QA / Tester',
      company: 'Opoto (E-commerce Project)',
      range: 'Jan 2024 — Jun 2024',
      bullets: [
        'Designed and executed test cases & test scenarios for dashboard and order flows.',
        'Reported & tracked bugs in Jira; collaborated with developers to verify fixes.'
      ]
    }
  ];

  const projects = [
    {
      title: 'Dashboard Automation Suite',
      desc: 'Selenium + Java + TestNG based automation for admin dashboard; dynamic handling of elements and pagination.',
      tags: ['Selenium', 'Java', 'TestNG', 'CI']
    },
    {
      title: 'API Validation Framework',
      desc: 'Contract and response validation scripts to ensure API stability and accurate error handling.',
      tags: ['Postman', 'Rest-Assured', 'JSON Schema']
    }
  ];

  const skills = [
    'Selenium (Java)', 'TestNG', 'Postman', 'REST API Testing', 'SQL', 'Jira', 'Git', 'CI/CD', 'Manual Testing', 'Accessibility Testing'
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-12">
      <header className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-semibold">{NAME[0]}</div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{NAME}</h1>
            <p className="text-sm text-gray-600">{TITLE}</p>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <a className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg hover:bg-gray-100" href="#contact"><Mail size={16} /> Contact</a>
          <a className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg hover:bg-gray-100" href="#resume"><DownloadCloud size={16} /> Resume</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto mt-10 grid gap-10">
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="md:flex items-center gap-6">
            <div className="flex-1">
              <motion.h2 initial={{y: 10, opacity:0}} animate={{y:0, opacity:1}} className="text-xl md:text-2xl font-semibold">Hi — I’m {NAME}.</motion.h2>
              <motion.p initial={{y: 6, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.05}} className="mt-3 text-gray-700">{BIO}</motion.p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="px-4 py-2 rounded-full border border-indigo-400 text-indigo-600 text-sm">View Projects</a>
                <a href="#contact" className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm">Get in touch</a>
              </div>
            </div>

            <div className="w-40 h-40 rounded-2xl bg-gradient-to-tr from-gray-200 to-gray-100 flex items-center justify-center md:ml-6">
              <div className="text-center text-sm text-gray-500">Add your photo here<br/>(replace with &lt;img /&gt;)</div>
            </div>
          </div>
        </section>

        <section id="experience" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Experience</h3>
          <div className="mt-4 flex flex-col gap-4">
            {experience.map((exp, i) => (
              <article key={i} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{exp.role}</h4>
                    <div className="text-sm text-gray-600">{exp.company}</div>
                  </div>
                  <div className="text-sm text-gray-500">{exp.range}</div>
                </div>
                <ul className="mt-3 list-disc pl-5 text-sm text-gray-700">
                  {exp.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Selected Projects</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            {projects.map((p, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <h4 className="font-medium">{p.title}</h4>
                <p className="text-sm text-gray-700 mt-2">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 border rounded-full text-gray-600">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Skills</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {skills.map((s, i) => (
              <span key={i} className="px-3 py-1 border rounded-full text-sm text-gray-700">{s}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="md:flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Contact</h3>
              <p className="text-sm text-gray-600 mt-2">Open to freelance, full-time roles, or collaborations. Reach out and let’s talk about quality.</p>

              <div className="mt-4 flex items-center gap-3">
                <a className="flex items-center gap-2 text-sm" href="mailto:tarunsai5555@gmail.com"><Mail size={16} /> tarunsai5555@gmail.com</a>
                <a className="flex items-center gap-2 text-sm" href="#resume"><DownloadCloud size={16} /> Download Resume</a>
              </div>
            </div>

            <form className="mt-6 md:mt-0 w-full md:w-1/2 border rounded-lg p-4">
              <label className="block text-sm text-gray-600">Your name</label>
              <input className="w-full mt-1 p-2 border rounded-md" placeholder="Your name" />

              <label className="block text-sm text-gray-600 mt-3">Email</label>
              <input className="w-full mt-1 p-2 border rounded-md" placeholder="you@example.com" />

              <label className="block text-sm text-gray-600 mt-3">Message</label>
              <textarea className="w-full mt-1 p-2 border rounded-md" rows="4" placeholder="What would you like to discuss?"></textarea>

              <div className="mt-3 flex justify-end">
                <button className="px-4 py-2 rounded-md bg-indigo-600 text-white">Send</button>
              </div>
            </form>
          </div>
        </section>

        <footer id="resume" className="text-center text-sm text-gray-600">
          <div className="flex items-center justify-center gap-4">
            <a href="#" title="GitHub"><Github size={18} /></a>
            <a href="#" title="LinkedIn"><Linkedin size={18} /></a>
          </div>
          <div className="mt-3">© {new Date().getFullYear()} {NAME} — QA Engineer · Built with ❤️ and tests</div>
        </footer>
      </main>
    </div>
  );
}
