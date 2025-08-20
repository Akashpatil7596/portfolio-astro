/* empty css                                 */
import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8H_Mjo-8.mjs';
/* empty css                               */
export { renderers } from '../renderers.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "404 - Page Not Found", "data-astro-cid-zetdm5md": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8" data-astro-cid-zetdm5md> <div class="text-center" data-astro-cid-zetdm5md>  <div class="relative mb-8" data-astro-cid-zetdm5md> <h1 class="text-9xl font-display font-bold text-gray-200 dark:text-gray-800" data-astro-cid-zetdm5md>
404
</h1> <div class="absolute inset-0 flex items-center justify-center" data-astro-cid-zetdm5md> <span class="text-6xl animate-bounce" data-astro-cid-zetdm5md>🚀</span> </div> </div>  <h2 class="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100" data-astro-cid-zetdm5md>
Oops! Page Not Found
</h2> <p class="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto" data-astro-cid-zetdm5md>
Looks like you've ventured into uncharted territory. The page you're looking for doesn't exist or has been moved.
</p>  <div class="flex flex-col sm:flex-row gap-4 justify-center" data-astro-cid-zetdm5md> <a href="/" class="px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300" data-astro-cid-zetdm5md>
Go Home
</a> <button onclick="history.back()" class="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700" data-astro-cid-zetdm5md>
Go Back
</button> </div>  <div class="mt-12" data-astro-cid-zetdm5md> <p class="text-sm text-gray-600 dark:text-gray-400 mb-4" data-astro-cid-zetdm5md>
Here are some helpful links:
</p> <div class="flex flex-wrap justify-center gap-4" data-astro-cid-zetdm5md> <a href="/projects" class="text-primary-600 dark:text-primary-400 hover:underline" data-astro-cid-zetdm5md>Projects</a> <span class="text-gray-400" data-astro-cid-zetdm5md>•</span> <a href="/about" class="text-primary-600 dark:text-primary-400 hover:underline" data-astro-cid-zetdm5md>About</a> <span class="text-gray-400" data-astro-cid-zetdm5md>•</span> <a href="/blog" class="text-primary-600 dark:text-primary-400 hover:underline" data-astro-cid-zetdm5md>Blog</a> <span class="text-gray-400" data-astro-cid-zetdm5md>•</span> <a href="/contact" class="text-primary-600 dark:text-primary-400 hover:underline" data-astro-cid-zetdm5md>Contact</a> </div> </div> </div> </section> ` })} `;
}, "/home/akash/Akash/personal/Astro/portfolio/src/pages/404.astro", void 0);

const $$file = "/home/akash/Akash/personal/Astro/portfolio/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
