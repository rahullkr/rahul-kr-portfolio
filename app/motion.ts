import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setupMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const each = (selector: string, fn: (el: HTMLElement, i: number) => void) =>
      gsap.utils.toArray<HTMLElement>(selector).forEach(fn);
    const enter = (trigger: HTMLElement) => ({
      trigger, start: "clamp(top 98%)", end: "clamp(top 63%)", scrub: .45
    });

    gsap.timeline({scrollTrigger: {
      trigger: "#home", start: "top top", end: "bottom top", scrub: .55
    }})
      .to(".portrait .photo", {yPercent: 22, scale: .79, rotation: -7, ease: "none"}, 0)
      .to(".portrait .logo img", {
        y: i => (i % 2 ? -95 : 115), rotation: i => i % 2 ? 45 : -45,
        scale: .65, ease: "none"
      }, 0)
      .to(".intro h1 > span", {xPercent: i => i % 2 ? 9 : -9, stagger: .08}, 0);
    gsap.from(".base span", {y: 18, opacity: 0, stagger: .09, duration: .65,
      scrollTrigger: {trigger: ".base", start: "top 98%"}});
    each("main section h2", el => {
      gsap.from(el, {clipPath:"inset(0 100% 0 0)", xPercent:-4,
        ease:"power2.out", scrollTrigger: enter(el)});
    });
    each(".offers article", (el,i) => {
      gsap.timeline({scrollTrigger: enter(el)})
        .from(el, {transformPerspective: 950, rotationY: (i-1)*26, rotationX: -15,
          y: 55, transformOrigin:"center bottom", duration: .8},0)
        .from(el.children, {y: 26, opacity:0, stagger:.11, duration:.55}, i*.06);
    });
    each(".work", el => {
      gsap.timeline({scrollTrigger: enter(el)})
        .from(el, {scaleX:.88, transformOrigin:"left center",duration:.65},0)
        .from(el.querySelector("strong"), {x: -38, rotationX: -75, transformPerspective:700},0)
        .from(el.querySelector(".view"), {rotation:-100,scale:.3},.14);
    });
    each(".skill,.split,.timeline,.cert", (el,i) => {
      gsap.from(el,{x:i%2 ? 32 : -32, scale:.95, scrollTrigger:enter(el)});
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.addEventListener("loadingdone",refresh);
    return () => document.fonts.removeEventListener("loadingdone",refresh);
  });
  media.add("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
    const events = new AbortController();
    document.querySelectorAll<HTMLElement>(".portrait,.offers article,.work,.base span").forEach(el => {
      const row = el.matches(".work");
      const layer = el.querySelector<HTMLElement>(".photo img,strong,h3") || el;
      const follow = (prop:string) => gsap.quickTo(layer,prop,{duration:.48,ease:"power3.out"});
      const x = follow("xPercent"), y = follow("yPercent"), tilt = follow("rotationY");
      gsap.set(layer,{transformPerspective:750});
      function move(a:number,b:number) {
        x(row ? a*2 : a*4);
        y(b*(row ? 9 : 4));
        tilt(a*(row ? 5 : 14));
      }
      el.addEventListener("pointermove",e=>{
        const r = el.getBoundingClientRect();
        const u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;
        el.style.setProperty("--light-x",u*100+"%");
        el.style.setProperty("--light-y",v*100+"%");
        move(u*2-1,v*2-1);
      },{signal:events.signal});
      el.addEventListener("pointerleave",()=>move(0,0),{signal:events.signal});
    });
    return () => events.abort();
  });
  return () => media.revert();
}
