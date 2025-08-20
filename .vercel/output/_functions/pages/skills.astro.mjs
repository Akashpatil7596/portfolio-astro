/* empty css                                 */
import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8H_Mjo-8.mjs';
import { $ as $$SkillsSection } from '../chunks/SkillsSection_BaKxchlm.mjs';
export { renderers } from '../renderers.mjs';

const $$Skills = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Skills - Portfolio" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="pt-32 pb-20"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 ">  <div class="text-center mb-12"> <h1 class="text-4xl sm:text-5xl font-display font-bold mb-4"> <span class="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent">
Technical Skills
</span> </h1> ${renderComponent($$result2, "SkillsSection", $$SkillsSection, {})} </div> </div>  <div class="container mx-auto px-4 sm:px-6 lg:px-8 mt-20"> <div class="max-w-4xl mx-auto"> <h2 class="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
Currently Learning
</h2> <div class="grid grid-cols-1 md:grid-cols-2 gap-6"> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-l-4 border-primary-500"> <h3 class="font-bold text-lg mb-2 text-gray-900 dark:text-gray-100">Rust Programming</h3> <p class="text-gray-600 dark:text-gray-400">
Exploring systems programming and memory safety with Rust for high-performance applications.
</p> </div> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-l-4 border-secondary-500"> <h3 class="font-bold text-lg mb-2 text-gray-900 dark:text-gray-100">Web3 & Blockchain</h3> <p class="text-gray-600 dark:text-gray-400">
Learning smart contract development and decentralized application architecture.
</p> </div> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-l-4 border-purple-500"> <h3 class="font-bold text-lg mb-2 text-gray-900 dark:text-gray-100">Machine Learning</h3> <p class="text-gray-600 dark:text-gray-400">
Deepening knowledge in ML algorithms and neural networks for AI-powered solutions.
</p> </div> <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border-l-4 border-indigo-500"> <h3 class="font-bold text-lg mb-2 text-gray-900 dark:text-gray-100">Cloud Architecture</h3> <p class="text-gray-600 dark:text-gray-400">
Advanced AWS services and serverless architecture patterns for scalable applications.
</p> </div> </div> </div> </div> </section> ` })}`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/pages/skills.astro", void 0);

const $$file = "/home/akash/Akash/personal/Astro/portfolio/src/pages/skills.astro";
const $$url = "/skills";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Skills,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
