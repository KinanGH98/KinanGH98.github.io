'use client';

import {useRef} from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
import {aboutCopy} from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function About()
{
    const root = useRef<HTMLElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);

    useGSAP(
        () => {
            gsap.set('.about-header > *', {y: 12, autoAlpha: 0});
            gsap.set('.about-paragraph', {y: 16, autoAlpha: 0});
            gsap.set('.about-meta', {y: 12, autoAlpha: 0});

            ScrollTrigger.create({
                trigger: '.about-header',
                start: 'top 88%',
                once: true,
                onEnter: () => {
                    gsap.to('.about-header > *', {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.6,
                        ease: 'expo.out',
                        stagger: 0.08,
                    });
                },
            });

            if (headlineRef.current) {
                SplitText.create(headlineRef.current, {
                    type: 'lines',
                    mask: 'lines',
                    linesClass: 'about-headline-line',
                    autoSplit: true,
                    onSplit(self) {
                        return gsap.from(self.lines, {
                            yPercent: 110,
                            duration: 0.8,
                            ease: 'expo.out',
                            stagger: 0.1,
                            scrollTrigger: {
                                trigger: headlineRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        });
                    },
                });
            }

            ScrollTrigger.batch('.about-paragraph', {
                start: 'top 82%',
                once: true,
                onEnter: (batch) => {
                    gsap.to(batch, {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.8,
                        ease: 'expo.out',
                        stagger: 0.15,
                        overwrite: true,
                    });
                },
            });

            ScrollTrigger.batch('.about-meta', {
                start: 'top 88%',
                once: true,
                onEnter: (batch) => {
                    gsap.to(batch, {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.7,
                        ease: 'expo.out',
                        stagger: 0.1,
                        overwrite: true,
                    });
                },
            });

            gsap.fromTo(
                '.about-numeral',
                {yPercent: -20, xPercent: -2},
                {
                    yPercent: 20,
                    xPercent: 2,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: root.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1,
                    },
                },
            );
        },
        {scope: root},
    );

    return (
        <section
            id="about"
            ref={root}
            className="px-gutter py-space-7 lg:py-space-8 scroll-mt-space-5 relative overflow-hidden"
        >
            {/* Giant background numeral, parallax-drifts as section scrolls */}
            <div
                aria-hidden
                className="absolute inset-0 flex items-center justify-end pointer-events-none select-none"
            >
                <span
                    className="about-numeral font-display font-black text-purple-deep opacity-[0.12] leading-none tracking-[-0.06em] -mr-[6vw]"
                    style={{fontSize: 'clamp(18rem, 55vw, 44rem)'}}
                >
                    07
                </span>
            </div>

            <div className="relative z-10">
                <header className="about-header flex items-baseline justify-between mb-space-5">
                    <p className="label-small">About</p>
                    <p className="label-small">~7 years engineering</p>
                </header>

                <div className="max-w-[44rem]">
                    <h2
                        ref={headlineRef}
                        className="font-display font-extrabold text-h2 text-ink leading-[1.05] tracking-[-0.02em] mb-space-5"
                    >
                        From building games to building production platforms.
                    </h2>

                    <div className="space-y-space-4 font-body text-body text-ink">
                        <p className="about-paragraph">
                            I&apos;m a senior full-stack developer based in Aleppo, Syria.
                            I build web products from the database to the UI, with
                            ASP.NET Core and PostgreSQL on the backend and React, Next.js
                            and TypeScript on the frontend, and I take them through
                            testing, CI/CD and deployment. At QMIND Tech I&apos;ve worked on{" "}
                            <span className="text-purple-loud font-semibold">
                                20+ production projects
                            </span>{" "}
                            — multi-tenant CRMs with double-entry accounting, SaaS
                            products, ERPs and government platforms — and I lead a team
                            of five.
                        </p>
                        <p className="about-paragraph">
                            My background in{" "}
                            <span className="text-purple-loud font-semibold">
                                game development
                            </span>{" "}
                            shapes how I approach the web: performance, complex state, and
                            tight interactions matter from day one. For five years I founded
                            and led a studio of four, building a 2D platformer in Unity and
                            C#; our playable demo released on Steam to positive reception
                            from players and content creators alike. That same care now goes
                            into multi-tenant APIs, accounting ledgers, access-control
                            systems, AI agents and bilingual Arabic/English interfaces.
                            I also run our deployment infrastructure, from the servers and
                            CI/CD pipelines to the DNS and CDN.
                        </p>
                    </div>

                    <p className="about-meta mt-space-5 font-body text-body text-ink-muted">
                        <span className="label-small mr-3">Currently —</span>
                        {aboutCopy.currently}
                    </p>

                    <div className="about-meta mt-space-5">
                        <p className="label-small mb-space-3">Stack</p>
                        <p className="font-body text-small text-ink-muted leading-relaxed">
                            {aboutCopy.stack.join('  ·  ')}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
