import { e as createComponent, m as maybeRenderHead, l as renderScript, h as addAttribute, r as renderTemplate } from './astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */

const $$SkillsSection = createComponent(($$result, $$props, $$slots) => {
  const skillCategories = [
    {
      title: "Advanced",
      icon: "\u{1F680}",
      skills: [
        { name: "Express.js", level: 95 },
        { name: "MongoDB", level: 95 },
        { name: "Stripe", level: 90 },
        { name: "Node.js", level: 92 },
        { name: "JavaScript", level: 93 }
      ]
    },
    {
      title: "Intermediate",
      icon: "\u{1F4AA}",
      skills: [
        { name: "NestJS", level: 75 },
        { name: "React.js", level: 75 },
        { name: "PostgreSQL", level: 70 },
        { name: "Redis", level: 70 },
        { name: "TypeScript", level: 72 }
      ]
    },
    {
      title: "Familiar",
      icon: "\u{1F4DA}",
      skills: [
        { name: "Angular", level: 60 },
        { name: "Golang", level: 55 },
        { name: "Docker", level: 60 },
        { name: "AWS", level: 58 },
        { name: "GraphQL", level: 55 }
      ]
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section id="skills" class="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50 mt-[80px]" data-astro-cid-ywmogu3j> <div class="container mx-auto" data-astro-cid-ywmogu3j> <div class="text-center mb-12" data-astro-cid-ywmogu3j> <h2 class="text-4xl font-display font-bold mb-4" data-astro-cid-ywmogu3j> <span class="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent" data-astro-cid-ywmogu3j>
Skills & Expertise
</span> </h2> <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-ywmogu3j>
A comprehensive overview of my technical skills and proficiency levels across various technologies.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8" data-astro-cid-ywmogu3j> ${skillCategories.map((category, categoryIndex) => renderTemplate`<div class="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"${addAttribute(`animation-delay: ${categoryIndex * 0.1}s`, "style")} data-astro-cid-ywmogu3j> <div class="flex items-center gap-3 mb-6" data-astro-cid-ywmogu3j> <span class="text-3xl" data-astro-cid-ywmogu3j>${category.icon}</span> <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100" data-astro-cid-ywmogu3j> ${category.title} </h3> </div> <div class="space-y-4" data-astro-cid-ywmogu3j> ${category.skills.map((skill, index) => renderTemplate`<div class="skill-item"${addAttribute(`animation-delay: ${categoryIndex * 0.1 + index * 0.05}s`, "style")} data-astro-cid-ywmogu3j> <div class="flex justify-between mb-2" data-astro-cid-ywmogu3j> <span class="text-gray-700 dark:text-gray-300 font-medium" data-astro-cid-ywmogu3j> ${skill.name} </span> <span class="text-gray-500 dark:text-gray-500 text-sm" data-astro-cid-ywmogu3j> ${skill.level}%
</span> </div> <div class="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden" data-astro-cid-ywmogu3j> <div class="skill-bar h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-1000 ease-out"${addAttribute(skill.level, "data-level")} style="width: 0%" data-astro-cid-ywmogu3j></div> </div> </div>`)} </div> </div>`)} </div> </div> </section>  ${renderScript($$result, "/home/akash/Akash/personal/Astro/portfolio/src/components/SkillsSection.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/components/SkillsSection.astro", void 0);

export { $$SkillsSection as $ };
