/* empty css                                 */
import { e as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8H_Mjo-8.mjs';
import { jsx, jsxs } from 'react/jsx-runtime';
import { useContext, useRef, useInsertionEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Box, MeshDistortMaterial } from '@react-three/drei';
import { u as useMotionValue, a as useTransform } from '../chunks/use-transform_cigiWziG.mjs';
import { M as MotionConfigContext, i as isMotionValue, f as frame, u as useIsomorphicLayoutEffect, a as frameData, b as animateValue, m as motion } from '../chunks/proxy_D8hjh6PG.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

function toNumber(v) {
    if (typeof v === "number")
        return v;
    return parseFloat(v);
}
/**
 * Creates a `MotionValue` that, when `set`, will use a spring animation to animate to its new state.
 *
 * It can either work as a stand-alone `MotionValue` by initialising it with a value, or as a subscriber
 * to another `MotionValue`.
 *
 * @remarks
 *
 * ```jsx
 * const x = useSpring(0, { stiffness: 300 })
 * const y = useSpring(x, { damping: 10 })
 * ```
 *
 * @param inputValue - `MotionValue` or number. If provided a `MotionValue`, when the input `MotionValue` changes, the created `MotionValue` will spring towards that value.
 * @param springConfig - Configuration options for the spring.
 * @returns `MotionValue`
 *
 * @public
 */
function useSpring(source, config = {}) {
    const { isStatic } = useContext(MotionConfigContext);
    const activeSpringAnimation = useRef(null);
    const value = useMotionValue(isMotionValue(source) ? toNumber(source.get()) : source);
    const latestValue = useRef(value.get());
    const latestSetter = useRef(() => { });
    const startAnimation = () => {
        /**
         * If the previous animation hasn't had the chance to even render a frame, render it now.
         */
        const animation = activeSpringAnimation.current;
        if (animation && animation.time === 0) {
            animation.sample(frameData.delta);
        }
        stopAnimation();
        activeSpringAnimation.current = animateValue({
            keyframes: [value.get(), latestValue.current],
            velocity: value.getVelocity(),
            type: "spring",
            restDelta: 0.001,
            restSpeed: 0.01,
            ...config,
            onUpdate: latestSetter.current,
        });
    };
    const stopAnimation = () => {
        if (activeSpringAnimation.current) {
            activeSpringAnimation.current.stop();
        }
    };
    useInsertionEffect(() => {
        return value.attach((v, set) => {
            /**
             * A more hollistic approach to this might be to use isStatic to fix VisualElement animations
             * at that level, but this will work for now
             */
            if (isStatic)
                return set(v);
            latestValue.current = v;
            latestSetter.current = set;
            frame.update(startAnimation);
            return value.get();
        }, stopAnimation);
    }, [JSON.stringify(config)]);
    useIsomorphicLayoutEffect(() => {
        if (isMotionValue(source)) {
            return source.on("change", (v) => value.set(toNumber(v)));
        }
    }, [value]);
    return value;
}

function Project3DModel({ color, hovered }) {
  const meshRef = useRef(null);
  return /* @__PURE__ */ jsx(Float, { speed: 2, rotationIntensity: 1, floatIntensity: 2, children: /* @__PURE__ */ jsx(Box, { args: [2, 2, 2], ref: meshRef, children: /* @__PURE__ */ jsx(
    MeshDistortMaterial,
    {
      color,
      attach: "material",
      distort: hovered ? 0.4 : 0.2,
      speed: 2,
      roughness: 0.2,
      metalness: 0.8
    }
  ) }) });
}
const ProjectCard3D = ({
  title,
  description,
  tags,
  image,
  liveUrl,
  githubUrl,
  index
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };
  const colors = ["#0ea5e9", "#d946ef", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];
  const color = colors[index % colors.length];
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      ref: cardRef,
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay: index * 0.1 },
      onMouseMove: handleMouseMove,
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: handleMouseLeave,
      style: {
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      },
      className: "relative group",
      children: /* @__PURE__ */ jsxs(
        motion.div,
        {
          animate: {
            background: isHovered ? `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)` : "transparent"
          },
          className: "relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-800",
          style: {
            transform: "translateZ(75px)",
            transformStyle: "preserve-3d"
          },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "relative h-48 overflow-hidden", children: [
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800", children: /* @__PURE__ */ jsxs(
                Canvas,
                {
                  camera: { position: [0, 0, 5], fov: 45 },
                  gl: { antialias: true, alpha: true },
                  children: [
                    /* @__PURE__ */ jsx("ambientLight", { intensity: 0.5 }),
                    /* @__PURE__ */ jsx("pointLight", { position: [10, 10, 10], intensity: 1 }),
                    /* @__PURE__ */ jsx(Project3DModel, { color, hovered: isHovered })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-6xl z-10", children: image }) })
            ] }),
            /* @__PURE__ */ jsxs(
              motion.div,
              {
                className: "p-6",
                style: {
                  transform: "translateZ(50px)"
                },
                children: [
                  /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold mb-2 text-gray-900 dark:text-gray-100", children: title }),
                  /* @__PURE__ */ jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: description }),
                  /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: tags.slice(0, 3).map((tag, i) => /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      initial: { opacity: 0, scale: 0 },
                      animate: { opacity: 1, scale: 1 },
                      transition: { delay: 0.5 + i * 0.1 },
                      className: "px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full",
                      style: {
                        transform: "translateZ(25px)"
                      },
                      children: tag
                    },
                    tag
                  )) }),
                  /* @__PURE__ */ jsxs(
                    motion.div,
                    {
                      className: "flex gap-4",
                      style: {
                        transform: "translateZ(30px)"
                      },
                      children: [
                        /* @__PURE__ */ jsxs(
                          "a",
                          {
                            href: liveUrl,
                            className: "flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors",
                            children: [
                              /* @__PURE__ */ jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" }) }),
                              "Live Demo"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxs(
                          "a",
                          {
                            href: githubUrl,
                            className: "flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors",
                            children: [
                              /* @__PURE__ */ jsx("svg", { className: "w-5 h-5", fill: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" }) }),
                              "Code"
                            ]
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
};

const projects = [
  {
    id: 1,
    title: "Givetap",
    description: "A platform that enables contactless donations and social impact tracking",
    category: "web",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "💳",
    liveUrl: "https://givetap.co.uk",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "ASL Shop",
    description: "E-commerce platform with advanced shopping features and seamless user experience",
    category: "web",
    tags: ["React", "Express", "PostgreSQL"],
    image: "🛒",
    liveUrl: "https://asl-shop.taskgrids.com",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Kiwimi",
    description: "Vietnamese platform for digital services and solutions with modern UI/UX",
    category: "web",
    tags: ["React", "Node.js", "MongoDB"],
    image: "🌏",
    liveUrl: "https://kiwimi.vn",
    githubUrl: "#"
  },
  {
    id: 4,
    title: "Xpo Fairs",
    description: "Virtual exhibition and fair management platform for online events",
    category: "web",
    tags: ["React", "Express", "PostgreSQL"],
    image: "🎪",
    liveUrl: "https://xpofairs.com",
    githubUrl: "#"
  },
  {
    id: 5,
    title: "Payment Gateway Integration",
    description: "Secure payment processing system with Stripe integration",
    category: "web",
    tags: ["Node.js", "Stripe", "MongoDB", "Express"],
    image: "💰",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 6,
    title: "Real-time Chat System",
    description: "WebSocket-based chat application with room management",
    category: "web",
    tags: ["Socket.io", "Node.js", "React", "Redis"],
    image: "💬",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 7,
    title: "API Development",
    description: "RESTful API with authentication and rate limiting",
    category: "opensource",
    tags: ["NestJS", "PostgreSQL", "JWT", "Redis"],
    image: "🔌",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 8,
    title: "Mobile App Backend",
    description: "Scalable backend for mobile applications",
    category: "mobile",
    tags: ["Express", "MongoDB", "AWS", "Docker"],
    image: "📱",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 9,
    title: "Analytics Dashboard",
    description: "Data visualization and analytics platform",
    category: "web",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    image: "📊",
    liveUrl: "#",
    githubUrl: "#"
  }
];
const ProjectGrid = () => {
  return /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000", children: projects.map((project, index) => /* @__PURE__ */ jsx(
    ProjectCard3D,
    {
      title: project.title,
      description: project.description,
      tags: project.tags,
      image: project.image,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      index
    },
    project.id
  )) });
};

const $$Projects = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Projects - Portfolio", "data-astro-cid-aid3sr62": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="pt-32 pb-20 px-4 sm:px-6 lg:px-8" data-astro-cid-aid3sr62> <div class="container mx-auto" data-astro-cid-aid3sr62>  <div class="text-center mb-12" data-astro-cid-aid3sr62> <h1 class="text-4xl sm:text-5xl font-display font-bold mb-4" data-astro-cid-aid3sr62> <span class="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent" data-astro-cid-aid3sr62>
My Projects
</span> </h1> <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-aid3sr62>
A collection of my work showcasing various technologies and problem-solving approaches
</p> </div>  ${renderComponent($$result2, "ProjectGrid", ProjectGrid, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/home/akash/Akash/personal/Astro/portfolio/src/components/ProjectGrid", "client:component-export": "default", "data-astro-cid-aid3sr62": true })} </div> </section> ` })}  ${renderScript($$result, "/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro", void 0);

const $$file = "/home/akash/Akash/personal/Astro/portfolio/src/pages/projects.astro";
const $$url = "/projects";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Projects,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
