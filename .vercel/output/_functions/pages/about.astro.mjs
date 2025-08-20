/* empty css                                 */
import { e as createComponent, m as maybeRenderHead, r as renderTemplate, k as renderComponent } from '../chunks/astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8H_Mjo-8.mjs';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$Timeline = createComponent(($$result, $$props, $$slots) => {
  const experiences = [
    {
      year: "2022 - Present",
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      description: "Leading development of enterprise web applications using React and Node.js. Mentoring junior developers and implementing best practices."
    },
    {
      year: "2020 - 2022",
      title: "Full Stack Developer",
      company: "Digital Solutions Ltd.",
      description: "Developed and maintained multiple client projects. Worked with modern JavaScript frameworks and cloud technologies."
    },
    {
      year: "2018 - 2020",
      title: "Frontend Developer",
      company: "Creative Agency",
      description: "Created responsive and interactive user interfaces. Collaborated with designers to implement pixel-perfect designs."
    },
    {
      year: "2017 - 2018",
      title: "Junior Developer",
      company: "Startup Hub",
      description: "Started my professional journey, learning and growing with a dynamic team. Worked on various web projects."
    }
  ];
  return renderTemplate`${maybeRenderHead()}<div class="mt-12"> <h2 class="text-2xl font-bold mb-8 text-gray-900 dark:text-gray-100">
Professional Journey
</h2> <div class="relative">  <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500"></div>  <div class="space-y-8"> ${experiences.map((exp, index) => renderTemplate`<div class="relative flex items-start gap-6 group">  <div class="relative z-10 flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-900 rounded-full shadow-lg group-hover:shadow-xl transition-shadow"> <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full"></div> </div>  <div class="flex-1 bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1"> <div class="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-1"> ${exp.year} </div> <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1"> ${exp.title} </h3> <div class="text-gray-600 dark:text-gray-400 font-medium mb-2"> ${exp.company} </div> <p class="text-gray-600 dark:text-gray-400"> ${exp.description} </p> </div> </div>`)} </div> </div> </div>`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/components/Timeline.astro", void 0);

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "About - Portfolio" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="pt-32 pb-20 px-4 sm:px-6 lg:px-8"> <div class="container mx-auto"> <div class="max-w-4xl mx-auto">  <div class="text-center mb-12"> <h1 class="text-4xl sm:text-5xl font-display font-bold mb-4"> <span class="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent">
About Me
</span> </h1> <p class="text-lg text-gray-600 dark:text-gray-400">
Passionate developer with a love for creating innovative solutions
</p> </div>  <div class="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg mb-12"> <div class="flex flex-col md:flex-row gap-8 items-center"> <div class="w-48 h-48 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-2xl flex items-center justify-center text-6xl">
👨‍💻
</div> <div class="flex-1"> <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
Hello, I'm Akash Patil
</h2> <p class="text-gray-600 dark:text-gray-400 mb-4">
I'm a passionate software developer specializing in building scalable web applications with modern technologies. 
                With expertise in Express.js, MongoDB, and React, I focus on creating robust backend systems and seamless user experiences. 
                My experience includes working with payment integrations like Stripe and building real-time applications.
</p> <p class="text-gray-600 dark:text-gray-400">
I've contributed to various projects including Givetap, ASL Shop, Kiwimi, and Xpo Fairs, where I've implemented 
                complex features and optimized performance. I'm always eager to learn new technologies and take on challenging 
                projects that push the boundaries of what's possible on the web.
</p> </div> </div> </div>  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"> <div class="text-3xl mb-3">🎯</div> <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Quality First</h3> <p class="text-gray-600 dark:text-gray-400 text-sm">
I believe in writing clean, maintainable code that stands the test of time.
</p> </div> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"> <div class="text-3xl mb-3">💡</div> <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Innovation</h3> <p class="text-gray-600 dark:text-gray-400 text-sm">
Always exploring new technologies and creative solutions to complex problems.
</p> </div> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"> <div class="text-3xl mb-3">🤝</div> <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Collaboration</h3> <p class="text-gray-600 dark:text-gray-400 text-sm">
Strong believer in teamwork and knowledge sharing for collective growth.
</p> </div> </div>  ${renderComponent($$result2, "Timeline", $$Timeline, {})}  <div class="bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-2xl p-8 mt-12"> <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
Interests & Hobbies
</h2> <div class="flex flex-wrap gap-3"> ${["Open Source", "Machine Learning", "Cloud Computing", "Photography", "Travel", "Reading", "Gaming", "Music"].map((interest) => renderTemplate`<span class="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300"> ${interest} </span>`)} </div> </div> </div> </div> </section> ` })}`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/pages/about.astro", void 0);

const $$file = "/home/akash/Akash/personal/Astro/portfolio/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
