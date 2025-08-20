/* empty css                                 */
import { e as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate, k as renderComponent } from '../chunks/astro/server_D7mwM5eH.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_8H_Mjo-8.mjs';
import { jsx, jsxs } from 'react/jsx-runtime';
import { useEffect, useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial, Torus, Box } from '@react-three/drei';
import { f as frame, c as cancelFrame, v as velocityPerSecond, d as interpolate, e as defaultOffset$1, g as clamp, w as warnOnce, a as frameData, h as useConstant, j as motionValue, u as useIsomorphicLayoutEffect, m as motion } from '../chunks/proxy_D8hjh6PG.mjs';
import { progress, noop, warning } from 'motion-utils';
import { resolveElements, supportsScrollTimeline } from 'motion-dom';
import { a as useTransform } from '../chunks/use-transform_cigiWziG.mjs';
import 'clsx';
/* empty css                                 */
import { $ as $$SkillsSection } from '../chunks/SkillsSection_BaKxchlm.mjs';
export { renderers } from '../renderers.mjs';

function observeTimeline(update, timeline) {
    let prevProgress;
    const onFrame = () => {
        const { currentTime } = timeline;
        const percentage = currentTime === null ? 0 : currentTime.value;
        const progress = percentage / 100;
        if (prevProgress !== progress) {
            update(progress);
        }
        prevProgress = progress;
    };
    frame.update(onFrame, true);
    return () => cancelFrame(onFrame);
}

const resizeHandlers = new WeakMap();
let observer;
function getElementSize(target, borderBoxSize) {
    if (borderBoxSize) {
        const { inlineSize, blockSize } = borderBoxSize[0];
        return { width: inlineSize, height: blockSize };
    }
    else if (target instanceof SVGElement && "getBBox" in target) {
        return target.getBBox();
    }
    else {
        return {
            width: target.offsetWidth,
            height: target.offsetHeight,
        };
    }
}
function notifyTarget({ target, contentRect, borderBoxSize, }) {
    var _a;
    (_a = resizeHandlers.get(target)) === null || _a === void 0 ? void 0 : _a.forEach((handler) => {
        handler({
            target,
            contentSize: contentRect,
            get size() {
                return getElementSize(target, borderBoxSize);
            },
        });
    });
}
function notifyAll(entries) {
    entries.forEach(notifyTarget);
}
function createResizeObserver() {
    if (typeof ResizeObserver === "undefined")
        return;
    observer = new ResizeObserver(notifyAll);
}
function resizeElement(target, handler) {
    if (!observer)
        createResizeObserver();
    const elements = resolveElements(target);
    elements.forEach((element) => {
        let elementHandlers = resizeHandlers.get(element);
        if (!elementHandlers) {
            elementHandlers = new Set();
            resizeHandlers.set(element, elementHandlers);
        }
        elementHandlers.add(handler);
        observer === null || observer === void 0 ? void 0 : observer.observe(element);
    });
    return () => {
        elements.forEach((element) => {
            const elementHandlers = resizeHandlers.get(element);
            elementHandlers === null || elementHandlers === void 0 ? void 0 : elementHandlers.delete(handler);
            if (!(elementHandlers === null || elementHandlers === void 0 ? void 0 : elementHandlers.size)) {
                observer === null || observer === void 0 ? void 0 : observer.unobserve(element);
            }
        });
    };
}

const windowCallbacks = new Set();
let windowResizeHandler;
function createWindowResizeHandler() {
    windowResizeHandler = () => {
        const size = {
            width: window.innerWidth,
            height: window.innerHeight,
        };
        const info = {
            target: window,
            size,
            contentSize: size,
        };
        windowCallbacks.forEach((callback) => callback(info));
    };
    window.addEventListener("resize", windowResizeHandler);
}
function resizeWindow(callback) {
    windowCallbacks.add(callback);
    if (!windowResizeHandler)
        createWindowResizeHandler();
    return () => {
        windowCallbacks.delete(callback);
        if (!windowCallbacks.size && windowResizeHandler) {
            windowResizeHandler = undefined;
        }
    };
}

function resize(a, b) {
    return typeof a === "function" ? resizeWindow(a) : resizeElement(a, b);
}

/**
 * A time in milliseconds, beyond which we consider the scroll velocity to be 0.
 */
const maxElapsed = 50;
const createAxisInfo = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
});
const createScrollInfo = () => ({
    time: 0,
    x: createAxisInfo(),
    y: createAxisInfo(),
});
const keys = {
    x: {
        length: "Width",
        position: "Left",
    },
    y: {
        length: "Height",
        position: "Top",
    },
};
function updateAxisInfo(element, axisName, info, time) {
    const axis = info[axisName];
    const { length, position } = keys[axisName];
    const prev = axis.current;
    const prevTime = info.time;
    axis.current = element[`scroll${position}`];
    axis.scrollLength = element[`scroll${length}`] - element[`client${length}`];
    axis.offset.length = 0;
    axis.offset[0] = 0;
    axis.offset[1] = axis.scrollLength;
    axis.progress = progress(0, axis.scrollLength, axis.current);
    const elapsed = time - prevTime;
    axis.velocity =
        elapsed > maxElapsed
            ? 0
            : velocityPerSecond(axis.current - prev, elapsed);
}
function updateScrollInfo(element, info, time) {
    updateAxisInfo(element, "x", info, time);
    updateAxisInfo(element, "y", info, time);
    info.time = time;
}

function calcInset(element, container) {
    const inset = { x: 0, y: 0 };
    let current = element;
    while (current && current !== container) {
        if (current instanceof HTMLElement) {
            inset.x += current.offsetLeft;
            inset.y += current.offsetTop;
            current = current.offsetParent;
        }
        else if (current.tagName === "svg") {
            /**
             * This isn't an ideal approach to measuring the offset of <svg /> tags.
             * It would be preferable, given they behave like HTMLElements in most ways
             * to use offsetLeft/Top. But these don't exist on <svg />. Likewise we
             * can't use .getBBox() like most SVG elements as these provide the offset
             * relative to the SVG itself, which for <svg /> is usually 0x0.
             */
            const svgBoundingBox = current.getBoundingClientRect();
            current = current.parentElement;
            const parentBoundingBox = current.getBoundingClientRect();
            inset.x += svgBoundingBox.left - parentBoundingBox.left;
            inset.y += svgBoundingBox.top - parentBoundingBox.top;
        }
        else if (current instanceof SVGGraphicsElement) {
            const { x, y } = current.getBBox();
            inset.x += x;
            inset.y += y;
            let svg = null;
            let parent = current.parentNode;
            while (!svg) {
                if (parent.tagName === "svg") {
                    svg = parent;
                }
                parent = current.parentNode;
            }
            current = svg;
        }
        else {
            break;
        }
    }
    return inset;
}

const namedEdges = {
    start: 0,
    center: 0.5,
    end: 1,
};
function resolveEdge(edge, length, inset = 0) {
    let delta = 0;
    /**
     * If we have this edge defined as a preset, replace the definition
     * with the numerical value.
     */
    if (edge in namedEdges) {
        edge = namedEdges[edge];
    }
    /**
     * Handle unit values
     */
    if (typeof edge === "string") {
        const asNumber = parseFloat(edge);
        if (edge.endsWith("px")) {
            delta = asNumber;
        }
        else if (edge.endsWith("%")) {
            edge = asNumber / 100;
        }
        else if (edge.endsWith("vw")) {
            delta = (asNumber / 100) * document.documentElement.clientWidth;
        }
        else if (edge.endsWith("vh")) {
            delta = (asNumber / 100) * document.documentElement.clientHeight;
        }
        else {
            edge = asNumber;
        }
    }
    /**
     * If the edge is defined as a number, handle as a progress value.
     */
    if (typeof edge === "number") {
        delta = length * edge;
    }
    return inset + delta;
}

const defaultOffset = [0, 0];
function resolveOffset(offset, containerLength, targetLength, targetInset) {
    let offsetDefinition = Array.isArray(offset) ? offset : defaultOffset;
    let targetPoint = 0;
    let containerPoint = 0;
    if (typeof offset === "number") {
        /**
         * If we're provided offset: [0, 0.5, 1] then each number x should become
         * [x, x], so we default to the behaviour of mapping 0 => 0 of both target
         * and container etc.
         */
        offsetDefinition = [offset, offset];
    }
    else if (typeof offset === "string") {
        offset = offset.trim();
        if (offset.includes(" ")) {
            offsetDefinition = offset.split(" ");
        }
        else {
            /**
             * If we're provided a definition like "100px" then we want to apply
             * that only to the top of the target point, leaving the container at 0.
             * Whereas a named offset like "end" should be applied to both.
             */
            offsetDefinition = [offset, namedEdges[offset] ? offset : `0`];
        }
    }
    targetPoint = resolveEdge(offsetDefinition[0], targetLength, targetInset);
    containerPoint = resolveEdge(offsetDefinition[1], containerLength);
    return targetPoint - containerPoint;
}

const ScrollOffset = {
    All: [
        [0, 0],
        [1, 1],
    ],
};

const point = { x: 0, y: 0 };
function getTargetSize(target) {
    return "getBBox" in target && target.tagName !== "svg"
        ? target.getBBox()
        : { width: target.clientWidth, height: target.clientHeight };
}
function resolveOffsets(container, info, options) {
    const { offset: offsetDefinition = ScrollOffset.All } = options;
    const { target = container, axis = "y" } = options;
    const lengthLabel = axis === "y" ? "height" : "width";
    const inset = target !== container ? calcInset(target, container) : point;
    /**
     * Measure the target and container. If they're the same thing then we
     * use the container's scrollWidth/Height as the target, from there
     * all other calculations can remain the same.
     */
    const targetSize = target === container
        ? { width: container.scrollWidth, height: container.scrollHeight }
        : getTargetSize(target);
    const containerSize = {
        width: container.clientWidth,
        height: container.clientHeight,
    };
    /**
     * Reset the length of the resolved offset array rather than creating a new one.
     * TODO: More reusable data structures for targetSize/containerSize would also be good.
     */
    info[axis].offset.length = 0;
    /**
     * Populate the offset array by resolving the user's offset definition into
     * a list of pixel scroll offets.
     */
    let hasChanged = !info[axis].interpolate;
    const numOffsets = offsetDefinition.length;
    for (let i = 0; i < numOffsets; i++) {
        const offset = resolveOffset(offsetDefinition[i], containerSize[lengthLabel], targetSize[lengthLabel], inset[axis]);
        if (!hasChanged && offset !== info[axis].interpolatorOffsets[i]) {
            hasChanged = true;
        }
        info[axis].offset[i] = offset;
    }
    /**
     * If the pixel scroll offsets have changed, create a new interpolator function
     * to map scroll value into a progress.
     */
    if (hasChanged) {
        info[axis].interpolate = interpolate(info[axis].offset, defaultOffset$1(offsetDefinition), { clamp: false });
        info[axis].interpolatorOffsets = [...info[axis].offset];
    }
    info[axis].progress = clamp(0, 1, info[axis].interpolate(info[axis].current));
}

function measure(container, target = container, info) {
    /**
     * Find inset of target within scrollable container
     */
    info.x.targetOffset = 0;
    info.y.targetOffset = 0;
    if (target !== container) {
        let node = target;
        while (node && node !== container) {
            info.x.targetOffset += node.offsetLeft;
            info.y.targetOffset += node.offsetTop;
            node = node.offsetParent;
        }
    }
    info.x.targetLength =
        target === container ? target.scrollWidth : target.clientWidth;
    info.y.targetLength =
        target === container ? target.scrollHeight : target.clientHeight;
    info.x.containerLength = container.clientWidth;
    info.y.containerLength = container.clientHeight;
    /**
     * In development mode ensure scroll containers aren't position: static as this makes
     * it difficult to measure their relative positions.
     */
    if (process.env.NODE_ENV !== "production") {
        if (container && target && target !== container) {
            warnOnce(getComputedStyle(container).position !== "static", "Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.");
        }
    }
}
function createOnScrollHandler(element, onScroll, info, options = {}) {
    return {
        measure: () => measure(element, options.target, info),
        update: (time) => {
            updateScrollInfo(element, info, time);
            if (options.offset || options.target) {
                resolveOffsets(element, info, options);
            }
        },
        notify: () => onScroll(info),
    };
}

const scrollListeners = new WeakMap();
const resizeListeners = new WeakMap();
const onScrollHandlers = new WeakMap();
const getEventTarget = (element) => element === document.documentElement ? window : element;
function scrollInfo(onScroll, { container = document.documentElement, ...options } = {}) {
    let containerHandlers = onScrollHandlers.get(container);
    /**
     * Get the onScroll handlers for this container.
     * If one isn't found, create a new one.
     */
    if (!containerHandlers) {
        containerHandlers = new Set();
        onScrollHandlers.set(container, containerHandlers);
    }
    /**
     * Create a new onScroll handler for the provided callback.
     */
    const info = createScrollInfo();
    const containerHandler = createOnScrollHandler(container, onScroll, info, options);
    containerHandlers.add(containerHandler);
    /**
     * Check if there's a scroll event listener for this container.
     * If not, create one.
     */
    if (!scrollListeners.has(container)) {
        const measureAll = () => {
            for (const handler of containerHandlers)
                handler.measure();
        };
        const updateAll = () => {
            for (const handler of containerHandlers) {
                handler.update(frameData.timestamp);
            }
        };
        const notifyAll = () => {
            for (const handler of containerHandlers)
                handler.notify();
        };
        const listener = () => {
            frame.read(measureAll, false, true);
            frame.read(updateAll, false, true);
            frame.update(notifyAll, false, true);
        };
        scrollListeners.set(container, listener);
        const target = getEventTarget(container);
        window.addEventListener("resize", listener, { passive: true });
        if (container !== document.documentElement) {
            resizeListeners.set(container, resize(container, listener));
        }
        target.addEventListener("scroll", listener, { passive: true });
    }
    const listener = scrollListeners.get(container);
    frame.read(listener, false, true);
    return () => {
        var _a;
        cancelFrame(listener);
        /**
         * Check if we even have any handlers for this container.
         */
        const currentHandlers = onScrollHandlers.get(container);
        if (!currentHandlers)
            return;
        currentHandlers.delete(containerHandler);
        if (currentHandlers.size)
            return;
        /**
         * If no more handlers, remove the scroll listener too.
         */
        const scrollListener = scrollListeners.get(container);
        scrollListeners.delete(container);
        if (scrollListener) {
            getEventTarget(container).removeEventListener("scroll", scrollListener);
            (_a = resizeListeners.get(container)) === null || _a === void 0 ? void 0 : _a();
            window.removeEventListener("resize", scrollListener);
        }
    };
}

function scrollTimelineFallback({ source, container, axis = "y", }) {
    // Support legacy source argument. Deprecate later.
    if (source)
        container = source;
    // ScrollTimeline records progress as a percentage CSSUnitValue
    const currentTime = { value: 0 };
    const cancel = scrollInfo((info) => {
        currentTime.value = info[axis].progress * 100;
    }, { container, axis });
    return { currentTime, cancel };
}
const timelineCache = new Map();
function getTimeline({ source, container = document.documentElement, axis = "y", } = {}) {
    // Support legacy source argument. Deprecate later.
    if (source)
        container = source;
    if (!timelineCache.has(container)) {
        timelineCache.set(container, {});
    }
    const elementCache = timelineCache.get(container);
    if (!elementCache[axis]) {
        elementCache[axis] = supportsScrollTimeline()
            ? new ScrollTimeline({ source: container, axis })
            : scrollTimelineFallback({ source: container, axis });
    }
    return elementCache[axis];
}
/**
 * If the onScroll function has two arguments, it's expecting
 * more specific information about the scroll from scrollInfo.
 */
function isOnScrollWithInfo(onScroll) {
    return onScroll.length === 2;
}
/**
 * Currently, we only support element tracking with `scrollInfo`, though in
 * the future we can also offer ViewTimeline support.
 */
function needsElementTracking(options) {
    return options && (options.target || options.offset);
}
function scrollFunction(onScroll, options) {
    if (isOnScrollWithInfo(onScroll) || needsElementTracking(options)) {
        return scrollInfo((info) => {
            onScroll(info[options.axis].progress, info);
        }, options);
    }
    else {
        return observeTimeline(onScroll, getTimeline(options));
    }
}
function scrollAnimation(animation, options) {
    animation.flatten();
    if (needsElementTracking(options)) {
        animation.pause();
        return scrollInfo((info) => {
            animation.time = animation.duration * info[options.axis].progress;
        }, options);
    }
    else {
        const timeline = getTimeline(options);
        if (animation.attachTimeline) {
            return animation.attachTimeline(timeline, (valueAnimation) => {
                valueAnimation.pause();
                return observeTimeline((progress) => {
                    valueAnimation.time = valueAnimation.duration * progress;
                }, timeline);
            });
        }
        else {
            return noop;
        }
    }
}
function scroll(onScroll, { axis = "y", ...options } = {}) {
    const optionsWithDefaults = { axis, ...options };
    return typeof onScroll === "function"
        ? scrollFunction(onScroll, optionsWithDefaults)
        : scrollAnimation(onScroll, optionsWithDefaults);
}

function refWarning(name, ref) {
    warning(Boolean(!ref || ref.current), `You have defined a ${name} options but the provided ref is not yet hydrated, probably because it's defined higher up the tree. Try calling useScroll() in the same component as the ref, or setting its \`layoutEffect: false\` option.`);
}
const createScrollMotionValues = () => ({
    scrollX: motionValue(0),
    scrollY: motionValue(0),
    scrollXProgress: motionValue(0),
    scrollYProgress: motionValue(0),
});
function useScroll({ container, target, layoutEffect = true, ...options } = {}) {
    const values = useConstant(createScrollMotionValues);
    const useLifecycleEffect = layoutEffect
        ? useIsomorphicLayoutEffect
        : useEffect;
    useLifecycleEffect(() => {
        refWarning("target", target);
        refWarning("container", container);
        return scroll((_progress, { x, y }) => {
            values.scrollX.set(x.current);
            values.scrollXProgress.set(x.progress);
            values.scrollY.set(y.current);
            values.scrollYProgress.set(y.progress);
        }, {
            ...options,
            container: (container === null || container === void 0 ? void 0 : container.current) || undefined,
            target: (target === null || target === void 0 ? void 0 : target.current) || undefined,
        });
    }, [container, target, JSON.stringify(options.offset)]);
    return values;
}

function AnimatedSphere({ position, color, scale = 1 }) {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });
  return /* @__PURE__ */ jsx(Float, { speed: 2, rotationIntensity: 1, floatIntensity: 2, children: /* @__PURE__ */ jsx(Sphere, { ref: meshRef, args: [1, 64, 64], position, scale, children: /* @__PURE__ */ jsx(
    MeshDistortMaterial,
    {
      color,
      attach: "material",
      distort: 0.5,
      speed: 2,
      roughness: 0.2,
      metalness: 0.8
    }
  ) }) });
}
function AnimatedTorus({ position, color }) {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return /* @__PURE__ */ jsx(Float, { speed: 3, rotationIntensity: 2, floatIntensity: 1, children: /* @__PURE__ */ jsx(Torus, { ref: meshRef, args: [1, 0.4, 16, 100], position, children: /* @__PURE__ */ jsx(
    "meshStandardMaterial",
    {
      color,
      emissive: color,
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.8
    }
  ) }) });
}
function AnimatedBox({ position, color }) {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });
  return /* @__PURE__ */ jsx(Float, { speed: 4, rotationIntensity: 1, floatIntensity: 3, children: /* @__PURE__ */ jsx(Box, { ref: meshRef, args: [1, 1, 1], position, children: /* @__PURE__ */ jsx(
    MeshDistortMaterial,
    {
      color,
      attach: "material",
      distort: 0.3,
      speed: 3,
      roughness: 0.4,
      metalness: 0.6
    }
  ) }) });
}
function ParticleField() {
  const particlesRef = useRef(null);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.075;
    }
  });
  return /* @__PURE__ */ jsxs("points", { ref: particlesRef, children: [
    /* @__PURE__ */ jsx("bufferGeometry", { children: /* @__PURE__ */ jsx(
      "bufferAttribute",
      {
        attach: "attributes-position",
        count: particles.length / 3,
        array: particles,
        itemSize: 3
      }
    ) }),
    /* @__PURE__ */ jsx(
      "pointsMaterial",
      {
        size: 0.05,
        color: "#0ea5e9",
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.8
      }
    )
  ] });
}
const Hero3D = () => {
  return /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10", children: /* @__PURE__ */ jsxs(
    Canvas,
    {
      camera: { position: [0, 0, 8], fov: 45 },
      gl: { antialias: true, alpha: true },
      style: { background: "transparent" },
      children: [
        /* @__PURE__ */ jsx("ambientLight", { intensity: 0.5 }),
        /* @__PURE__ */ jsx("directionalLight", { position: [10, 10, 5], intensity: 1 }),
        /* @__PURE__ */ jsx("pointLight", { position: [-10, -10, -5], intensity: 0.5, color: "#d946ef" }),
        /* @__PURE__ */ jsx("pointLight", { position: [10, -10, 5], intensity: 0.5, color: "#0ea5e9" }),
        /* @__PURE__ */ jsx(AnimatedSphere, { position: [-3, 2, -2], color: "#0ea5e9", scale: 0.8 }),
        /* @__PURE__ */ jsx(AnimatedTorus, { position: [3, -1, -3], color: "#d946ef" }),
        /* @__PURE__ */ jsx(AnimatedBox, { position: [0, -2, -1], color: "#8b5cf6" }),
        /* @__PURE__ */ jsx(AnimatedSphere, { position: [2, 1, -4], color: "#ec4899", scale: 0.6 }),
        /* @__PURE__ */ jsx(ParticleField, {}),
        /* @__PURE__ */ jsx(
          OrbitControls,
          {
            enableZoom: false,
            enablePan: false,
            autoRotate: true,
            autoRotateSpeed: 0.5,
            maxPolarAngle: Math.PI / 2,
            minPolarAngle: Math.PI / 2
          }
        )
      ]
    }
  ) });
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  useTransform(scrollY, [0, 500], [0, 150]);
  useTransform(scrollY, [0, 300], [1, 0]);
  return /* @__PURE__ */ jsxs("section", { ref: containerRef, className: "relative min-h-screen flex items-center justify-center pt-16 overflow-hidden", children: [
    /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary-900/20 to-secondary-900/20" }), children: /* @__PURE__ */ jsx(Hero3D, {}) }),
    /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "mb-4",
          children: /* @__PURE__ */ jsx("span", { className: "inline-block px-4 py-2 bg-gradient-to-r from-primary-900/30 to-secondary-900/30 rounded-full text-primary-300 font-medium", children: "👋 Welcome to my portfolio" })
        }
      ),
      /* @__PURE__ */ jsx(
        motion.h1,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.1 },
          className: "text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6",
          children: /* @__PURE__ */ jsx("span", { className: "bg-gradient-to-r from-primary-400 via-purple-400 to-secondary-400 bg-clip-text text-transparent bg-300% animate-gradient", children: "Akash Patil" })
        }
      ),
      /* @__PURE__ */ jsx(
        motion.p,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.2 },
          className: "text-xl sm:text-2xl md:text-3xl text-gray-400 mb-8",
          children: "Software Developer"
        }
      ),
      /* @__PURE__ */ jsx(
        motion.p,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.3 },
          className: "max-w-2xl mx-auto text-lg text-gray-400 mb-12",
          children: "Passionate about building scalable web applications with modern technologies. Specializing in full-stack development with expertise in Express.js, MongoDB, and React."
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.4 },
          className: "flex flex-col sm:flex-row gap-4 justify-center mb-20",
          children: [
            /* @__PURE__ */ jsx(
              motion.a,
              {
                href: "/projects",
                whileHover: { scale: 1.05 },
                whileTap: { scale: 0.95 },
                className: "px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300",
                children: "View My Work"
              }
            ),
            /* @__PURE__ */ jsx(
              motion.a,
              {
                href: "/contact",
                whileHover: { scale: 1.05 },
                whileTap: { scale: 0.95 },
                className: "px-8 py-4 bg-gray-800 text-gray-100 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700",
                children: "Get In Touch"
              }
            )
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg opacity-20",
        animate: {
          y: [0, -20, 0],
          rotate: [0, 180, 360]
        },
        transition: {
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "absolute bottom-20 right-10 w-16 h-16 bg-gradient-to-br from-secondary-400 to-primary-400 rounded-full opacity-20",
        animate: {
          y: [0, 20, 0],
          rotate: [0, -180, -360]
        },
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    )
  ] });
};

const $$FeaturedProjects = createComponent(($$result, $$props, $$slots) => {
  const projects = [
    {
      title: "Givetap",
      description: "A platform that enables contactless donations and social impact tracking",
      image: "\u{1F4B3}",
      tags: ["React", "Node.js", "MongoDB"],
      liveUrl: "https://givetap.co.uk",
      githubUrl: "#",
      featured: true
    },
    {
      title: "ASL Shop",
      description: "E-commerce platform with advanced shopping features and seamless user experience",
      image: "\u{1F6D2}",
      tags: ["React", "Express", "PostgreSQL"],
      liveUrl: "https://asl-shop.taskgrids.com",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Kiwimi",
      description: "Vietnamese platform for digital services and solutions with modern UI/UX",
      image: "\u{1F30F}",
      tags: ["React", "Node.js", "MongoDB"],
      liveUrl: "https://kiwimi.vn",
      githubUrl: "#",
      featured: true
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section id="projects" class="py-20 px-4 sm:px-6 lg:px-8" data-astro-cid-ncpqzoed> <div class="container mx-auto" data-astro-cid-ncpqzoed> <div class="text-center mb-12" data-astro-cid-ncpqzoed> <h2 class="text-4xl font-display font-bold mb-4" data-astro-cid-ncpqzoed> <span class="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent" data-astro-cid-ncpqzoed>
Featured Projects
</span> </h2> <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-ncpqzoed>
Here are some of my recent projects that showcase my skills and passion for creating innovative solutions.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-astro-cid-ncpqzoed> ${projects.map((project, index) => renderTemplate`<div class="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"${addAttribute(`animation-delay: ${index * 0.1}s`, "style")} data-astro-cid-ncpqzoed>  <div class="relative h-48 overflow-hidden bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900" data-astro-cid-ncpqzoed> <div class="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 group-hover:opacity-0 transition-opacity duration-300" data-astro-cid-ncpqzoed></div> <div class="flex items-center justify-center h-full" data-astro-cid-ncpqzoed> <span class="text-6xl opacity-50" data-astro-cid-ncpqzoed>🚀</span> </div> </div>  <div class="p-6" data-astro-cid-ncpqzoed> <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100" data-astro-cid-ncpqzoed> ${project.title} </h3> <p class="text-gray-600 dark:text-gray-400 mb-4" data-astro-cid-ncpqzoed> ${project.description} </p>  <div class="flex flex-wrap gap-2 mb-4" data-astro-cid-ncpqzoed> ${project.tags.map((tag) => renderTemplate`<span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm rounded-full" data-astro-cid-ncpqzoed> ${tag} </span>`)} </div>  <div class="flex gap-4" data-astro-cid-ncpqzoed> <a${addAttribute(project.liveUrl, "href")} class="flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors" data-astro-cid-ncpqzoed> <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-ncpqzoed> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" data-astro-cid-ncpqzoed></path> </svg>
Live Demo
</a> <a${addAttribute(project.githubUrl, "href")} class="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors" data-astro-cid-ncpqzoed> <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" data-astro-cid-ncpqzoed> <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" data-astro-cid-ncpqzoed></path> </svg>
Code
</a> </div> </div> </div>`)} </div> <div class="text-center mt-12" data-astro-cid-ncpqzoed> <a href="/projects" class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300" data-astro-cid-ncpqzoed>
View All Projects
<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-ncpqzoed> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-astro-cid-ncpqzoed></path> </svg> </a> </div> </div> </section> `;
}, "/home/akash/Akash/personal/Astro/portfolio/src/components/FeaturedProjects.astro", void 0);

const $$ContactCTA = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-20 px-4 sm:px-6 lg:px-8"> <div class="container mx-auto"> <div class="relative bg-gradient-to-br from-primary-600 to-secondary-600 rounded-3xl overflow-hidden">  <div class="absolute inset-0 opacity-10"> <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg width=" 60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" %3E%3Cg fill="none" fill-rule="evenodd" %3E%3Cg fill="%23ffffff" fill-opacity="0.4" %3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z" %3E%3C g%3E%3C g%3E%3C svg%3E');"></div> </div> <div class="relative px-8 py-16 sm:px-12 sm:py-20 text-center"> <h2 class="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
Let's Build Something Amazing Together
</h2> <p class="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
I'm always interested in hearing about new projects and opportunities. 
          Whether you have a question or just want to say hi, feel free to reach out!
</p> <div class="flex flex-col sm:flex-row gap-4 justify-center"> <a href="/contact" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"> <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg>
Get In Touch
</a> <a href="/resume.pdf" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105"> <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path> </svg>
Download Resume
</a> </div>  <div class="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-white/90"> <a href="mailto:contact@example.com" class="flex items-center gap-2 hover:text-white transition-colors"> <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg>
contact@example.com
</a> <a href="tel:+1234567890" class="flex items-center gap-2 hover:text-white transition-colors"> <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path> </svg>
+1 (234) 567-890
</a> </div> </div> </div> </div> </section>`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/components/ContactCTA.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Portfolio - Full Stack Developer" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "LoadingScreen", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "/home/akash/Akash/personal/Astro/portfolio/src/components/LoadingScreen", "client:component-export": "default" })} ${renderComponent($$result2, "Hero", Hero, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/home/akash/Akash/personal/Astro/portfolio/src/components/Hero", "client:component-export": "default" })} ${renderComponent($$result2, "FeaturedProjects", $$FeaturedProjects, {})} ${renderComponent($$result2, "SkillsSection", $$SkillsSection, {})} ${renderComponent($$result2, "ContactCTA", $$ContactCTA, {})} ` })}`;
}, "/home/akash/Akash/personal/Astro/portfolio/src/pages/index.astro", void 0);

const $$file = "/home/akash/Akash/personal/Astro/portfolio/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
