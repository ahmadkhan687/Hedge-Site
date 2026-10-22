The Hedge Collective — Performance Review & Prioritized Plan

Audit context (confirmed from your screenshots): Lighthouse 13.5.0, emulated desktop, custom throttling, initial load, captured Oct 20 2026 ~4:53 PM GMT+5. URL appears to be the marketing homepage (“Systems for serious outcomes.”).

Stack (confirmed from repo): Next.js 16 App Router, React 19, Tailwind 4, motion 12, custom [dotted-globe.tsx](The-Hedge-Site/src/components/ui/dotted-globe.tsx), static assets under /Home/* (not present in git; served in production).

Implementation scope (user-approved)

Implement: items 1–6 and 9 from the action table below (images, globe deferral + CPU, Motion/viewport gating, fonts/priority, signals-feed deferral, dynamic OperatingModelSection).

Do not implement:





Item 8 — Modern browserslist / legacy JavaScript (~14 KiB)



Item 7 — Compress background MP4 (moving-flowing-bg.mp4)

Note: Cursor is in plan mode; code changes require switching to Agent mode and re-running “implement the plan (excluding MP4 + browserslist).”



Ready-to-apply implementation checklist

A. Images — [next.config.ts](The-Hedge-Site/next.config.ts)





Remove unoptimized: true from images (keep remotePatterns for Supabase).



Remove unoptimized prop from all static /Home/* images in src/components/home/** and marketing about/*, varro/*, request-access/* where src is local (keep unoptimized={url.includes("supabase.co")} on CMS-driven images only).



[OperatingModelSection.tsx](The-Hedge-Site/src/components/home/OperatingModelSection.tsx): remove priority from home1.webp.



[DarkContainerSection.tsx](The-Hedge-Site/src/components/home/DarkContainerSection.tsx): remove priority from VarroImage.



Decorative maps: add fetchPriority="low" on world-map.webp in Threat/Domains/OurApproach.



Asset ops (outside repo): re-export oversized masters (e.g. 6172×3112) to ≤2400px width WebP/AVIF in /public/Home/ on deploy — required for full ~2.7 MB savings.

B. Globe deferral — new [src/lib/defer-non-critical.ts](The-Hedge-Site/src/lib/defer-non-critical.ts)





deferNonCritical(fn, timeoutMs) via requestIdleCallback + setTimeout fallback.



onFirstUserIntent(fn) on pointerdown / touchstart / wheel / keydown.

C. [HeroGlobeLazy.tsx](The-Hedge-Site/src/components/home/HeroGlobeLazy.tsx)





Gate <HeroGlobe /> behind ready state: activate on idle (2.5s timeout) OR first user intent; static #F4F0EA placeholder until then.

D. [HeroGlobe.tsx](The-Hedge-Site/src/components/home/HeroGlobe.tsx)





Wrap signals-feed load() + interval in deferNonCritical after mounted (extra guard so feed never races LCP).

E. [dotted-globe.tsx](The-Hedge-Site/src/components/ui/dotted-globe.tsx)





Dot counts: ~3500 mobile / ~6000 desktop (from 4000 / 8000).



Canvas DPR: Math.min(devicePixelRatio, 1.75).



Remove unconditional startLoop() on mount; start RAF only when IntersectionObserver reports inView.

F. Below-fold JS — new [HomeSectionGate.tsx](The-Hedge-Site/src/components/home/HomeSectionGate.tsx)





Client wrapper: IntersectionObserver with rootMargin: 20%; placeholder minHeight: 900 until active; render children when intersecting.

G. [page.tsx](The-Hedge-Site/src/app/(site)/page.tsx)





dynamic(() => import OperatingModelSection).



Wrap Threat through Perspective in <HomeSectionGate> (remove duplicate outer scroll-section divs — gate owns class).

H. Fonts — [layout.tsx](The-Hedge-Site/src/app/layout.tsx)





Set ebGaramond preload: false (keep weights/styles for design parity); keep inter preload: true for UI/LCP adjacency.

I. Validation (post-deploy)





Lighthouse desktop + mobile: TBT, payload, LCP, “Improve image delivery”.



Network: /_next/image?url=... for /Home assets; no full-size WebP on first load.



Confirmed metrics (Lighthouse only)







Metric



Value



Rating





Performance score



63



Needs improvement





FCP



0.3 s



Good





LCP



1.9 s



Needs improvement





TBT



1,140 ms



Poor





CLS



0



Good





Speed Index



1.0 s



Good





Total transfer (diagnostic)



~3,538 KiB



Large





Est. image savings (insight)



~2,718 KiB



—





Main-thread work (diagnostic)



~14.1 s



High





JS execution (diagnostic)



~6.9 s



High





Long tasks (diagnostic)



20



—

Accessibility 93, Best Practices 100, SEO 100 — out of scope except where they intersect (e.g. cookie banner UX).



Issue-by-issue analysis

1. Excessive image bytes / poor image delivery





Issue: Lighthouse “Improve image delivery” (2,718 KiB est. savings); “Avoid enormous network payloads” (3,538 KiB total).



Root cause (confirmed):





Global Next Image optimization is disabled in [next.config.ts](The-Hedge-Site/next.config.ts): images: { unoptimized: true }.



Homepage sections explicitly pass unoptimized on /Home/*.webp (e.g. [OperatingModelSection.tsx](The-Hedge-Site/src/components/home/OperatingModelSection.tsx), [ThreatSection.tsx](The-Hedge-Site/src/components/home/ThreatSection.tsx)).



Layout hints at very large source dimensions (e.g. xl:aspect-[6172/3112] on home1.webp), strongly suggesting files are served near full camera/export resolution rather than display size.



Impact: Slow download on constrained networks; decode/memory cost; competes with JS on the main thread during load; contributes to LCP if a large image is the LCP element.



Recommended steps:





Re-enable Next.js Image optimization (remove unoptimized: true unless there is a hard deployment constraint — document that constraint if it exists).



Pre-export /Home assets at responsive widths (e.g. 640 / 1080 / 1600 / 2400) in WebP or AVIF; avoid multi‑megapixel masters for in-page use.



Audit sizes on every fill image; align with [HOME_CONTENT_SHELL](The-Hedge-Site/src/components/home/homeLayout.ts) breakpoints.



Limit priority to the single true LCP candidate (see issue 4); today both [Navbar](The-Hedge-Site/src/components/Navbar.tsx) logo and [OperatingModelSection](The-Hedge-Site/src/components/home/OperatingModelSection.tsx) home1.webp use priority.



Consider fetchPriority="high" only on LCP; default low for decorative maps (world-map.webp).



Priority: Critical (largest Lighthouse-estimated win).



Validation: Production Network tab — compare transferred bytes per /Home/* before/after; Lighthouse “Improve image delivery” should shrink or disappear; total payload should drop toward <1–1.5 MB for homepage.



2. High Total Blocking Time / main-thread work / JS execution time





Issue: TBT 1,140 ms (Poor); diagnostics ~14.1 s main-thread work, ~6.9 s JS execution, 20 long tasks.



Root cause (confirmed + suspected):





Confirmed: Homepage hero loads [HeroGlobe](The-Hedge-Site/src/components/home/HeroGlobe.tsx) → [DottedGlobe](The-Hedge-Site/src/components/ui/dotted-globe.tsx) immediately ([HeroGlobeLazy](The-Hedge-Site/src/components/home/HeroGlobeLazy.tsx) has no idle/interaction deferral). Globe builds 4,000–8,000 dots and runs a continuous requestAnimationFrame loop from mount (startLoop()), plus a second RAF loop for tooltip hit-testing.



Confirmed: Most homepage sections import [text-reveal.tsx](The-Hedge-Site/src/components/ui/text-reveal.tsx) (motion/react). All sections are rendered in one page ([page.tsx](The-Hedge-Site/src/app/(site)/page.tsx)), so client boundaries hydrate for the full document on first load despite dynamic() code-splitting.



Confirmed: [OperatingModelSection](The-Hedge-Site/src/components/home/OperatingModelSection.tsx) is not dynamically imported (unlike sections below), so it stays on the critical path.



Suspected: Parsing/executing the large dotted-globe module and Motion feature set dominates long tasks; exact chunk attribution needs a bundle/timeline trace (not in screenshots).



Impact: Poor Lighthouse Performance score despite good FCP/SI; risk of sluggish scroll/input during first seconds (INP not shown in screenshots but TBT is a proxy).



Recommended steps:





Defer hero globe JS until after LCP: requestIdleCallback / IntersectionObserver with conservative rootMargin, or load on first user interaction (“Drag to explore” already sets expectation). Keep static hero background (HeroGlobeLazy loading placeholder).



Reduce globe per-frame cost: lower dot count on desktop, cap devicePixelRatio at 1.5–2 for canvas backing store, simplify gradients/shadows in the frame loop, ensure loop stays paused when off-screen (partially implemented via IO — verify startLoop() on mount does not negate benefit during hero-in-view period).



Trim Motion surface area: split text-reveal so below-fold sections import lighter variants; lazy-hydrate reveal animations via content-visibility + useInView with rootMargin so Motion work starts only near viewport (CSS content-visibility: auto on [.scroll-section](The-Hedge-Site/src/app/globals.css) helps paint, not JS).



Dynamically import [OperatingModelSection](The-Hedge-Site/src/components/home/OperatingModelSection.tsx) or move non-critical images off priority.



Run @next/bundle-analyzer on production build to rank chunks (globe vs motion vs framework).



Priority: Critical (primary score lever given TBT).



Validation: Chrome Performance recording — count long tasks >50 ms in first 5 s; Lighthouse TBT target <200 ms (good) or <600 ms (acceptable); compare main-thread “Scripting” time before/after deferral.



3. LCP at 1.9 s (needs improvement)





Issue: LCP 1.9 s while FCP 0.3 s and SI 1.0 s are good — paint starts fast but largest element finishes late.



Root cause (suspected — needs LCP element from report):





Likely candidates on homepage: (a) hero h1 with [EB Garamond](The-Hedge-Site/src/app/layout.tsx) (preloaded), (b) hero globe canvas once animating, (c) home1.webp with priority in section 2, (d) [logo.webp](The-Hedge-Site/src/components/Navbar.tsx) with priority.



Hero copy is intentionally static for LCP (comment in HeroSection) — if LCP is still text, font subset/weight may be the delay; if LCP is image/canvas, bytes/JS deferral apply.



Impact: Core Web Vitals “needs improvement” band for LCP on desktop; mobile often worse (not in this run).



Recommended steps:





Open Lighthouse “LCP breakdown” / “Largest Contentful Paint element” — record element node + subparts (TTFB, load delay, render delay).



If LCP is text: reduce EB Garamond weights/styles loaded at root (currently multiple weights + italic); ensure preload: true only for weights used above the fold.



If LCP is home1.webp or logo: fix image pipeline (issue 1) and reprioritize priority flags.



If LCP is globe: defer globe (issue 2) and treat canvas as decorative for LCP (static poster or CSS).



Priority: High.



Validation: Lighthouse LCP <2.5 s (good); field data in CrUX if available; repeat test with mobile throttling.



4. Render-blocking requests





Issue: Lighthouse flag “Render-blocking requests” (orange).



Root cause (suspected): Next.js CSS bundles + [next/font/google](The-Hedge-Site/src/app/layout.tsx) stylesheet injection for five families; possible sync scripts from framework (GTM is consent-gated — [ConsentGtm](The-Hedge-Site/src/components/cookies/ConsentGtm.tsx) — unlikely on first paint unless analytics accepted).



Impact: Extends time-to-first-render of LCP resource; usually secondary to TBT/payload on this site.



Recommended steps:





In Lighthouse, expand the audit to list exact URLs (CSS vs font vs other).



Consolidate fonts: five families with multiple weights is heavy — audit usage with coverage tool; drop unused weights/subsets.



Keep display: "swap" (already set); avoid adding sync third-party scripts in <head>.



Priority: Medium.



Validation: Render-blocking section empty or only critical CSS; FCP/LCP stable or improved.



5. Network dependency tree





Issue: Lighthouse “Network dependency tree” (red).



Root cause (suspected): Parallel chains of JS chunks (page → globe chunk → motion), font CSS → font files, and /api/signals-feed from [HeroGlobe](The-Hedge-Site/src/components/home/HeroGlobe.tsx) on mount competing with hero resources.



Impact: Lengthens critical path when many high-priority requests start together.



Recommended steps:





Defer /api/signals-feed until globe is visible and idle (pulses are enhancement; sessionStorage cache already helps repeat views).



Preconnect only if using external image CDN after optimization; avoid redundant preloads.



Map critical path in DevTools Network (“Priority” + initiator stack) after globe deferral.



Priority: Medium.



Validation: Lighthouse dependency tree depth/count reduced; fewer high-priority requests before LCP.



6. Legacy JavaScript (~14 KiB)





Issue: Lighthouse “Legacy JavaScript” est. savings ~14 KiB.



Root cause (suspected): Default Next/SWC targets or dependencies shipping ES5/polyfills for older browsers; no custom browserslist in project root found.



Impact: Small relative to TBT/payload — minor parse cost.



Recommended steps:





Add explicit modern browserslist (e.g. last 2 Chrome/Firefox/Safari + not dead) aligned with audience.



Verify Next 16 experimental / compiler settings for modern output if applicable to your hosting.



Priority: Low.



Validation: Lighthouse legacy JS audit cleared or savings <5 KiB.



7. Unused JavaScript (~53 KiB)





Issue: Lighthouse “Reduce unused JavaScript”.



Root cause (suspected): Shared chunks (motion, globe utilities, cookie banner) loaded on homepage but partially unused on first interaction.



Impact: Moderate; overlaps with issue 2.



Recommended steps: Code-splitting + deferral (issues 2 and 5); tree-shake Motion imports (import only used APIs).



Priority: Medium (after globe/motion deferral).



Validation: Coverage tab shows lower “unused bytes” on main bundle; Lighthouse unused JS reduced.



8. Third-party / cookie banner (contextual)





Issue: Cookie banner visible in filmstrip; not a separate Lighthouse failure.



Root cause (confirmed): [CookieBanner](The-Hedge-Site/src/components/cookies/CookieBanner.tsx) is a client component in root layout; GTM loads only after analytics consent.



Impact: Small hydration cost; GTM absent until consent (good for performance on first visit).



Recommended steps: Keep consent gating; avoid loading GTM on “Reject”; ensure banner does not shift layout (CLS already 0).



Priority: Low (maintain current pattern).



Validation: No GTM network activity until accept; CLS remains 0.



9. Video asset (moving-flowing-bg.mp4)





Issue: Part of large payload (not broken out in screenshots).



Root cause (confirmed): [LoopingBackgroundVideo](The-Hedge-Site/src/components/ui/LoopingBackgroundVideo.tsx) uses preload="none" and IO-gated load — good pattern; risk remains if MP4 is oversized for desktop-only background.



Impact: Bandwidth when section enters view; minor main-thread decode.



Recommended steps: Compress/re-encode (lower bitrate, shorter loop); confirm desktop-only visibility ([CapabilitiesBackgroundVideo](The-Hedge-Site/src/components/home/CapabilitiesBackgroundVideo.tsx)).



Priority: Medium (after images).



Validation: Network shows MP4 only after scroll; file size <500 KiB target (adjust to creative needs).



Key bottlenecks (summary)

flowchart TD
  subgraph confirmed [Confirmed bottlenecks]
    Images["Image pipeline disabled + oversized /Home assets"]
    Globe["Hero DottedGlobe: large JS + RAF + 4k-8k dots at load"]
    Motion["motion/react via text-reveal across all sections"]
  end
  subgraph metrics [Lighthouse symptoms]
    TBT["TBT 1140ms"]
    Payload["Payload ~3.5MB"]
    LCP["LCP 1.9s"]
  end
  Images --> Payload
  Images --> LCP
  Globe --> TBT
  Motion --> TBT
  Payload --> LCP





Transfer size (~3.5 MB, ~77% image-related per Lighthouse estimate) — strongly tied to unoptimized: true and full-size WebPs.



Main-thread blocking (TBT) — hero globe + widespread Motion hydration on a single long page.



LCP gap — fast first paint but delayed largest content; element-specific fix requires LCP breakdown.



Prioritized action plan (impact × effort)







Order



Action



Impact



Effort



Depends on





1



Fix image optimization + resize /Home masters



Very high



Medium



Hosting must support Next Image or alternative CDN optimizer





2



Defer hero globe init until post-LCP / interaction



Very high



Medium



UX sign-off on static hero fallback





3



Reduce globe CPU (dots, DPR, simplify draw)



High



Medium



#2 for best effect





4



Lazy-hydrate Motion reveals for below-fold sections



High



Medium–High



May need component splits





5



Rationalize priority images + font weights



Medium



Low



LCP element identification





6



Defer signals-feed fetch



Medium



Low



None





7



Compress background MP4



—



—



Out of scope





8



Modern browserslist / legacy JS



—



—



Out of scope





9



Bundle analyzer + chunk cleanup



Medium



Low



Production build (optional)

Target outcomes (realistic after 1–4): Performance score 80+ on desktop lab test; TBT <600 ms; total payload <1.5 MB; LCP <2.5 s (good). Mobile should be tested separately — likely stricter globe dot count already exists but hero still loads globe immediately.



Dependencies and additional diagnostics

Dependencies





Hosting/image: Re-enabling [images.unoptimized: false](The-Hedge-Site/next.config.ts) requires Sharp (already in devDependencies) on the deployment platform (e.g. Vercel supports this; static export would not).



Design/UX: Deferred globe and reduced motion must match brand (“Live view · Drag to explore”).



Asset pipeline: /Home/* binaries live outside git — coordinate with design/export workflow for responsive variants.

Diagnostics to run before implementation (recommended)





Lighthouse LCP breakdown — confirm LCP element (text vs home1.webp vs logo vs canvas).



Chrome Performance profile — 6 s recording on cold load; attribute long tasks to dotted-globe vs motion vs React hydration.



next build + bundle analyzer — chunk sizes for homepage route.



Production Network waterfall — byte size and dimensions for each /Home/*.webp and MP4.



Repeat Lighthouse on mobile (Moto G power + slow 4G) — desktop score 63 may overstate real-world mobile.



Optional: WebPageTest from UK edge to validate TTFB/CDN (not visible in current screenshots).

Not claimed: Exact per-URL byte counts, LCP element identity, or server TTFB — those require the diagnostics above, not inferred from code alone.