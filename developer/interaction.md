# Interaction design

> Part of the `developer` skill. Read this file when the task adds or changes motion,
> feedback, transitions, loading states, gestures, hover/focus states, toasts, drag and
> drop, or scroll animation, in **any** UI: websites, web apps, dashboards, admin panels,
> internal tools, or mobile web. It is stack-agnostic: the principles and the plain
> CSS/JS patterns work everywhere; the React/Framer Motion examples are one
> implementation, so translate them to the project's own stack (Vue, Svelte, Angular,
> Solid, Astro, vanilla JS, native mobile) and use the animation tools it already has.
>
> **Hallmark** (`design-engine/`) is the design engine; its motion rules (`transform` and
> `opacity` only, one reveal at most, reduced-motion fallback, visible by default) win
> where they are stricter. Avoid tilt, scroll-jacking, and a scroll-triggered fade on
> every section.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

Create interactions that are clear, fast, and calm. Motion should help the user, never
slow them down.

## When to use

- Microinteractions that confirm an action (hover, press, toggle, copy, save)
- Component and page transitions
- Loading states and skeleton screens
- Gesture interactions (swipe, drag, pull)
- Notifications and toasts
- Drag-and-drop interfaces
- Scroll-triggered animation (apps and tools: sparingly)
- Hover, focus, and active states

## Core principles

**1. Purposeful motion.** Motion communicates, it does not decorate:
- **Feedback:** confirm the action happened.
- **Orientation:** show where an element came from or went to.
- **Focus:** direct attention to the important change.
- **Continuity:** keep context during transitions.

If a motion does none of these, remove it.

**2. Timing**

| Duration | Use |
|---|---|
| 100-150 ms | Micro-feedback (hover, click) |
| 200-300 ms | Small transitions (toggle, dropdown) |
| 300-500 ms | Medium transitions (modal, page change) |
| 500 ms+ | Complex, choreographed sequences (rare) |

Define the scale once as tokens and reuse it everywhere.

**3. Easing**

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);     /* decelerate: entering */
  --ease-in: cubic-bezier(0.55, 0, 1, 0.45);     /* accelerate: exiting */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1); /* moving between positions */
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* overshoot: playful, use rarely */

  --dur-fast: 120ms;
  --dur-base: 250ms;
  --dur-slow: 400ms;

  /* placeholders: map to the project's own tokens */
  --color-muted: #e5e7eb;
  --color-track: #d1d5db;
  --color-accent: #2563eb;
  --color-on-accent: #fff;
  --shadow-raised: 0 12px 24px rgb(0 0 0 / 0.1);
  --shadow-thumb: 0 1px 2px rgb(0 0 0 / 0.3);
}
```

## Stack-agnostic first: CSS

Prefer plain CSS for hover, focus, press, toggle, skeleton, and simple enter/exit. It
needs no library and works in every stack.

```css
.btn {
  transition: transform var(--dur-fast) var(--ease-out),
              background-color var(--dur-fast) var(--ease-out);
}
.btn:hover  { transform: scale(1.02); }
.btn:active { transform: scale(0.98); }
.btn:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

.card {
  transition: transform var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out);
}
.card:hover { transform: translateY(-4px); box-shadow: var(--shadow-raised); }
```

Reach for a JS animation library only when CSS can't do it: interruptible springs,
gestures, shared-element or layout animations, orchestrated sequences. The default
libraries are **Motion (motion.dev)** and **Anime.js** (next section). Don't add GSAP or
another animation library alongside them.

## Animation libraries: Motion and Anime.js

Frontends in this skill animate with these two. Both work in any stack, are tree-shakeable,
and animate `transform`/`opacity` on the GPU. Install only what the task needs, check the
current docs for the installed version's API, and respect reduced motion in both.

| Use | Pick |
|---|---|
| Component UI: enter/exit, hover, press, layout and shared-element, springs, gestures, drag, scroll and in-view effects | **Motion** (`motion`; React: `motion/react`; Vue: `motion-v`) |
| Timelines and sequences, staggered grids and lists, SVG line drawing and morphing, text splitting, number counters, scroll-synced storytelling | **Anime.js** (`animejs`) |

If a project already uses one, keep it and add the other only when its strengths are
needed. Plain CSS still wins for simple hover, focus, and toggles.

**Motion (vanilla JS; React and Vue use `<motion.div>` / `motion-v` components)**

```js
import { animate, stagger, hover, press, inView } from "motion";

animate(".card", { opacity: [0, 1], y: [16, 0] }, { duration: 0.3, delay: stagger(0.05) });

hover(".btn", (el) => {
  animate(el, { scale: 1.02 }, { type: "spring", stiffness: 400, damping: 17 });
  return () => animate(el, { scale: 1 });
});

press(".btn", (el) => {
  animate(el, { scale: 0.98 });
  return () => animate(el, { scale: 1 });
});

inView(".section", (el) => { animate(el, { opacity: [0, 1] }); });
```

React: `import { motion, AnimatePresence, useReducedMotion } from "motion/react"`, with
`layout`, `layoutId` (shared element), `whileHover`, `whileTap`, `drag`, and `exit`.

**Anime.js (v4)**

```js
import { animate, createTimeline, stagger, svg } from "animejs";

animate(".list-item", { opacity: [0, 1], translateY: [12, 0], delay: stagger(60), duration: 400, ease: "outExpo" });

const tl = createTimeline({ defaults: { duration: 500, ease: "outQuad" } });
tl.add(".title", { opacity: [0, 1], translateY: [20, 0] })
  .add(".subtitle", { opacity: [0, 1] }, "-=250");

animate(svg.createDrawable(".logo path"), { draw: ["0 0", "0 1"], duration: 900 });
```

Rules for both:
- Animate `transform` and `opacity`; avoid layout properties.
- Clean up on unmount: cancel or revert animations and remove listeners (`animation.cancel()`
  / `revert()`; Motion's returned stop controls).
- Skip or shorten under `prefers-reduced-motion` (Motion: `useReducedMotion()` in React or
  `matchMedia`; Anime.js: check `matchMedia` before creating the animation).
- Use the timing and easing tokens above; one scale across the app.
- Keep animations interruptible and never block input while they run.
- Follow Hallmark's motion limits: a hero entrance, hover and press, and at most one
  reveal; never scroll-triggered card fades. A dialog opening after a user action (such as
  the success dialog) is a state change, not a reveal, so it is exempt.

## Interaction patterns

### 1. Loading states

**Skeleton screens** preserve layout while content loads, so nothing jumps.

```css
.skeleton { background: var(--color-muted); border-radius: 8px; animation: pulse 2s ease-in-out infinite; }
```
```html
<div class="card-skeleton" aria-busy="true">
  <div class="skeleton" style="height:12rem"></div>
  <div class="skeleton" style="height:1rem;width:75%;margin-top:1rem"></div>
  <div class="skeleton" style="height:1rem;width:50%;margin-top:.5rem"></div>
</div>
```

**Progress indicators** show determinate progress when the total is known.

```html
<div class="progress" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress__bar" style="transform:scaleX(.4)"></div>
</div>
```
```css
.progress { height: 8px; background: var(--color-muted); border-radius: 999px; overflow: hidden; }
.progress__bar { height: 100%; background: var(--color-accent); transform-origin: left;
                 transition: transform var(--dur-base) var(--ease-out); }
```

Rules: skeleton for every content area (never a spinner or "Loading…" text there), a small
inline spinner only inside a submitting button or field, progress bar when the percentage is
known. Show a skeleton only after ~150 ms to avoid flicker, and keep it up for at least
~300 ms once shown. Respect reduced motion: use a static tint instead of the pulse.

**Success dialog animation** (rules in `frontend.md`, "Success feedback"). Motion animates the
dialog, Anime.js draws the check mark and staggers the text:

```js
import { animate } from "motion";
import { createTimeline, stagger, svg } from "animejs";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function showDone(dialog) {
  dialog.hidden = false;
  if (reduced()) return;
  dialog.querySelectorAll(".done__text > *").forEach((el) => { el.style.opacity = 0; });
  animate(dialog.querySelector(".done__card"),
    { opacity: [0, 1], scale: [0.96, 1], y: [12, 0] },
    { type: "spring", stiffness: 300, damping: 26 });
  createTimeline({ defaults: { ease: "outQuad" } })
    .add(svg.createDrawable(".done__check path"), { draw: ["0 0", "0 1"], duration: 450 })
    .add(".done__text > *", { opacity: [0, 1], translateY: [8, 0], delay: stagger(70), duration: 300 }, "-=150");
}

function hideDone(dialog) {
  if (reduced()) { dialog.hidden = true; return; }
  animate(dialog.querySelector(".done__card"), { opacity: 0, scale: 0.98 }, { duration: 0.15 })
    .finished.then(() => { dialog.hidden = true; });
}
```

In React, wrap the dialog in `<AnimatePresence>` with `motion.div` for enter and exit, and run
the Anime.js check draw in an effect that cancels on unmount. Keep the total under ~900 ms
and never block the buttons while it runs.

### 2. State transitions

Toggle with a smooth thumb (CSS only; works in any framework by binding `aria-checked`):

```html
<button class="toggle" role="switch" aria-checked="false"><span class="toggle__thumb"></span></button>
```
```css
.toggle { position: relative; width: 48px; height: 24px; border-radius: 999px; background: var(--color-track);
          transition: background-color var(--dur-base); }
.toggle[aria-checked="true"] { background: var(--color-accent); }
.toggle__thumb { position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; border-radius: 50%;
                 background: var(--color-on-accent); box-shadow: var(--shadow-thumb);
                 transition: transform var(--dur-base) var(--spring); }
.toggle[aria-checked="true"] .toggle__thumb { transform: translateX(24px); }
```

### 3. Page and route transitions

Vanilla / any stack, using the View Transitions API with a safe fallback:

```js
function navigate(update) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return update();
  }
  document.startViewTransition(update);
}
```
```css
::view-transition-old(root) { animation: fade-out var(--dur-base) var(--ease-in); }
::view-transition-new(root) { animation: fade-in var(--dur-base) var(--ease-out); }
```

React with Motion (one implementation):

```jsx
import { AnimatePresence, motion } from "motion/react";

export function PageTransition({ children, routeKey }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

Equivalents: Vue `<Transition>`/`<TransitionGroup>`, Svelte `transition:fade`/`in:fly`,
Angular route animations, Next.js/Remix with the View Transitions API.

### 4. Feedback patterns

Confirm every action: button press, save success, copy, delete, error. Put the feedback
where the user is looking (inline, or a toast), not somewhere else.

Spring button (React + Motion):

```jsx
<motion.button
  onClick={onClick}
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  {children}
</motion.button>
```

Ripple on click (framework-free):

```js
button.addEventListener("click", (e) => {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  button.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
});
```
```css
.btn--ripple { position: relative; overflow: hidden; }
.ripple { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: var(--color-on-accent); opacity: .3;
          transform: translate(-50%, -50%) scale(0); animation: ripple 600ms var(--ease-out) forwards; }
@keyframes ripple { to { transform: translate(-50%, -50%) scale(40); opacity: 0; } }
```

Toasts: appear within ~200 ms, auto-dismiss after 4-6 s (longer for errors, never for
errors that need action), pause on hover and focus, are announced with `role="status"`
(`role="alert"` for errors), and can be dismissed by keyboard. Stack them; don't pile 10.

### 5. Gesture interactions

Use Pointer Events (one API for mouse, touch, and pen) and always provide a non-gesture
alternative (a visible button or a keyboard action).

Swipe to dismiss (React + Motion):

```jsx
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 100) onDismiss(); }}
  className="cursor-grab active:cursor-grabbing"
>
  {children}
</motion.div>
```

Framework-free: listen to `pointerdown`/`pointermove`/`pointerup`, update a
`transform: translateX()` while dragging, dismiss past a threshold, otherwise animate
back. Set `touch-action` so the browser doesn't fight the gesture.

### 6. Drag and drop

Show a clear drag handle, a lifted dragged item, a visible drop target, and an insertion
indicator. Support keyboard reordering (move up/down) and announce changes to screen
readers. Use the platform or the project's existing drag library; don't hand-roll it
unless asked.

### 7. Scroll-triggered animation

In apps and tools, use it only for real purpose (lazy-loading, sticky headers, progress).
Use `IntersectionObserver` or CSS scroll-driven animations, never scroll listeners that
read layout every frame. Animate once, not on every scroll.

## CSS animation patterns

```css
@keyframes fade-in  { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes fade-out { to { opacity: 0; } }
@keyframes pulse    { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
@keyframes spin     { to { transform: rotate(360deg); } }

.animate-fade-in { animation: fade-in var(--dur-base) var(--ease-out); }
.animate-pulse   { animation: pulse 2s ease-in-out infinite; }
.animate-spin    { animation: spin 1s linear infinite; }
```

## Accessibility (required)

Always respect the user's motion preference:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

In JS, read it with `matchMedia("(prefers-reduced-motion: reduce)")` (React Motion:
`useReducedMotion()`) and skip or shorten animation. Content must never be hidden
because an animation didn't run.

Also: every interactive element has visible `:focus-visible` styling, state changes are
exposed to assistive tech (`aria-checked`, `aria-busy`, `aria-live`), nothing moves
without a way to pause it if it runs longer than 5 s, and nothing flashes more than
3 times a second.

## Best practices

- **Performance first:** animate `transform` and `opacity` for smooth 60 fps.
- **Reduced motion:** always supported.
- **Consistent timing:** one duration and easing scale across the whole app.
- **Natural physics:** prefer springs and ease-out over linear.
- **Interruptible:** the user can cancel or change course mid-animation.
- **Progressive enhancement:** the UI works without the animation.
- **Test on real devices:** low-end phones behave very differently.

## Common issues

- **Janky animation:** don't animate `width`, `height`, `top`, `left`, or `margin`; use `transform`.
- **Over-animation:** too much motion causes fatigue; cut anything that does not help.
- **Blocking interaction:** never block user input while an animation runs.
- **Memory leaks:** remove listeners, observers, and timers on unmount.
- **Flash of content:** use `will-change` sparingly and only on elements about to animate.
- **Layout shift:** reserve space for loaders, toasts, and images so nothing jumps.
