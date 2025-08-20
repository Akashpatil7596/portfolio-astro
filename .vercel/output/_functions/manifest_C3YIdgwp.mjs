import 'kleur/colors';
import { p as decodeKey } from './chunks/astro/server_D7mwM5eH.mjs';
import 'clsx';
import 'cookie';
import './chunks/astro-designed-error-pages_NtkQcIoZ.mjs';
import 'es-module-lexer';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/noop-middleware_CzuyjZdh.mjs';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/akash/Akash/personal/Astro/portfolio/","cacheDir":"file:///home/akash/Akash/personal/Astro/portfolio/node_modules/.astro/","outDir":"file:///home/akash/Akash/personal/Astro/portfolio/dist/","srcDir":"file:///home/akash/Akash/personal/Astro/portfolio/src/","publicDir":"file:///home/akash/Akash/personal/Astro/portfolio/public/","buildClientDir":"file:///home/akash/Akash/personal/Astro/portfolio/dist/client/","buildServerDir":"file:///home/akash/Akash/personal/Astro/portfolio/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"},{"type":"inline","content":"@keyframes float{0%,to{transform:translateY(0)}50%{transform:translateY(-20px)}}.animate-float[data-astro-cid-zetdm5md]{animation:float 3s ease-in-out infinite}\n"}],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/contact","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/contact\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/contact.ts","pathname":"/api/contact","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/newsletter","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/newsletter\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"newsletter","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/newsletter.ts","pathname":"/api/newsletter","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"}],"routeData":{"route":"/contact","isIndex":false,"type":"page","pattern":"^\\/contact\\/?$","segments":[[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact.astro","pathname":"/contact","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"},{"type":"inline","content":".filter-btn[data-astro-cid-aid3sr62]{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.filter-btn[data-astro-cid-aid3sr62]:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(31 41 55 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.filter-btn[data-astro-cid-aid3sr62]:hover{--tw-bg-opacity: 1;background-color:rgb(229 231 235 / var(--tw-bg-opacity, 1))}.filter-btn[data-astro-cid-aid3sr62]:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(55 65 81 / var(--tw-bg-opacity, 1))}.filter-btn[data-astro-cid-aid3sr62].active{background-image:linear-gradient(to right,var(--tw-gradient-stops));--tw-gradient-from: #0284c7 var(--tw-gradient-from-position);--tw-gradient-to: rgb(2 132 199 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);--tw-gradient-to: #c026d3 var(--tw-gradient-to-position);--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}\n"}],"routeData":{"route":"/projects","isIndex":false,"type":"page","pattern":"^\\/projects\\/?$","segments":[[{"content":"projects","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/projects.astro","pathname":"/projects","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"},{"type":"inline","content":"@keyframes fadeInUp{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}#skills[data-astro-cid-ywmogu3j] .grid[data-astro-cid-ywmogu3j]>div[data-astro-cid-ywmogu3j]{animation:fadeInUp .6s ease-out forwards;opacity:0}.skill-item[data-astro-cid-ywmogu3j]{animation:fadeInUp .6s ease-out forwards;opacity:0}\n"}],"routeData":{"route":"/skills","isIndex":false,"type":"page","pattern":"^\\/skills\\/?$","segments":[[{"content":"skills","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/skills.astro","pathname":"/skills","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.TGmgVhn_.css"},{"type":"inline","content":"@keyframes fadeInUp{0%{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}#projects[data-astro-cid-ncpqzoed] .grid[data-astro-cid-ncpqzoed]>div[data-astro-cid-ncpqzoed]{animation:fadeInUp .6s ease-out forwards;opacity:0}\n@keyframes fadeInUp{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}#skills[data-astro-cid-ywmogu3j] .grid[data-astro-cid-ywmogu3j]>div[data-astro-cid-ywmogu3j]{animation:fadeInUp .6s ease-out forwards;opacity:0}.skill-item[data-astro-cid-ywmogu3j]{animation:fadeInUp .6s ease-out forwards;opacity:0}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/akash/Akash/personal/Astro/portfolio/src/pages/404.astro",{"propagation":"none","containsHead":true}],["/home/akash/Akash/personal/Astro/portfolio/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/home/akash/Akash/personal/Astro/portfolio/src/pages/contact.astro",{"propagation":"none","containsHead":true}],["/home/akash/Akash/personal/Astro/portfolio/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro",{"propagation":"none","containsHead":true}],["/home/akash/Akash/personal/Astro/portfolio/src/pages/skills.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000astro-internal:middleware":"_astro-internal_middleware.mjs","\u0000noop-actions":"_noop-actions.mjs","\u0000@astro-page:src/pages/404@_@astro":"pages/404.astro.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/api/contact@_@ts":"pages/api/contact.astro.mjs","\u0000@astro-page:src/pages/api/newsletter@_@ts":"pages/api/newsletter.astro.mjs","\u0000@astro-page:src/pages/contact@_@astro":"pages/contact.astro.mjs","\u0000@astro-page:src/pages/projects@_@astro":"pages/projects.astro.mjs","\u0000@astro-page:src/pages/skills@_@astro":"pages/skills.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_C3YIdgwp.mjs","/home/akash/Akash/personal/Astro/portfolio/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_Du_rIF72.mjs","/home/akash/Akash/personal/Astro/portfolio/src/components/ProjectGrid":"_astro/ProjectGrid.D7yLwndY.js","/home/akash/Akash/personal/Astro/portfolio/src/components/ContactForm":"_astro/ContactForm.BKv9vfcf.js","/home/akash/Akash/personal/Astro/portfolio/src/components/Hero":"_astro/Hero.FBwRaY1b.js","/home/akash/Akash/personal/Astro/portfolio/src/components/LoadingScreen":"_astro/LoadingScreen.BOMYF8Ky.js","@astrojs/react/client.js":"_astro/client.C7KjcMrq.js","/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro?astro&type=script&index=0&lang.ts":"_astro/projects.astro_astro_type_script_index_0_lang.Ta2nDT9T.js","/home/akash/Akash/personal/Astro/portfolio/src/components/SkillsSection.astro?astro&type=script&index=0&lang.ts":"_astro/SkillsSection.astro_astro_type_script_index_0_lang.C0OGV6Cd.js","/home/akash/Akash/personal/Astro/portfolio/src/components/Navigation.astro?astro&type=script&index=0&lang.ts":"_astro/Navigation.astro_astro_type_script_index_0_lang.Dlfo2CDU.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro?astro&type=script&index=0&lang.ts","const e=document.querySelectorAll(\".filter-btn\");e.forEach(t=>{t.addEventListener(\"click\",()=>{e.forEach(c=>c.classList.remove(\"active\")),t.classList.add(\"active\");const i=t.getAttribute(\"data-filter\");window.dispatchEvent(new CustomEvent(\"filterProjects\",{detail:i}))})});"],["/home/akash/Akash/personal/Astro/portfolio/src/components/SkillsSection.astro?astro&type=script&index=0&lang.ts","const i={threshold:.5,rootMargin:\"0px 0px -100px 0px\"},l=new IntersectionObserver(o=>{o.forEach(e=>{e.isIntersecting&&(e.target.querySelectorAll(\".skill-bar\").forEach(t=>{const r=t.getAttribute(\"data-level\");setTimeout(()=>{t.style.width=`${r}%`},100)}),l.unobserve(e.target))})},i),s=document.getElementById(\"skills\");s&&l.observe(s);"],["/home/akash/Akash/personal/Astro/portfolio/src/components/Navigation.astro?astro&type=script&index=0&lang.ts","const n=document.getElementById(\"mobile-menu-button\"),e=document.getElementById(\"mobile-menu\");n?.addEventListener(\"click\",()=>{e?.classList.toggle(\"hidden\")});document.addEventListener(\"click\",t=>{!n?.contains(t.target)&&!e?.contains(t.target)&&e?.classList.add(\"hidden\")});"]],"assets":["/_astro/about.TGmgVhn_.css","/favicon.svg","/robots.txt","/_astro/ContactForm.BKv9vfcf.js","/_astro/Float.odMhtR5b.js","/_astro/Hero.FBwRaY1b.js","/_astro/LoadingScreen.BOMYF8Ky.js","/_astro/ProjectGrid.D7yLwndY.js","/_astro/client.C7KjcMrq.js","/_astro/index.Dkaqzkgy.js","/_astro/proxy.ulfLC7Nw.js","/_astro/shapes.pp6YEJM6.js"],"buildFormat":"directory","checkOrigin":true,"serverIslandNameMap":[],"key":"aDfciy6JP7TdvAbpkQ1MXDyAWcJToXMeH3ygXRh7p6E="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
