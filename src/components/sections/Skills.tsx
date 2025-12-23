"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { type Application } from "@splinetool/runtime";
import Spline from "@splinetool/react-spline";

import { SKILLS, type Skill } from "@/data/skills-constants";
import { sleep } from "@/utils/sleep";
import useMediaQuery from "@/hooks/useMediaQuery";
import soundEffects from "@/utils/soundEffects";
import { cn } from "@/lib/utils";

const STATES = {
    hero: {
        desktop: {
            scale: { x: 0.35, y: 0.33, z: 0.35 },
            position: { x: 20, y: 0, z: 40 },
            rotation: { x: 0, y: 0, z: 0 },
        },
        mobile: {
            scale: { x: 0.35, y: 0.33, z: 0.35 }, // Matched desktop to rely on CSS scaling
            position: { x: 10, y: 0, z: 0 },
            rotation: { x: 0, y: 0, z: 0 },
        },
        mobileSmall: {
            scale: { x: 0.35, y: 0.33, z: 0.35 }, // Matched desktop to rely on CSS scaling
            position: { x: 10, y: 0, z: 0 },
            rotation: { x: 0, y: 0, z: 0 },
        },
    },
    skills: {
        desktop: {
            scale: { x: 0.33, y: 0.33, z: 0.33 },
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: 0, y: Math.PI / 12, z: 0 },
        },
        mobile: {
            scale: { x: 0.33, y: 0.33, z: 0.33 }, // Matched desktop
            position: { x: 0, y: -10, z: 0 },
            rotation: { x: 0, y: Math.PI / 6, z: 0 },
        },
        mobileSmall: {
            scale: { x: 0.33, y: 0.33, z: 0.33 }, // Matched desktop
            position: { x: 0, y: -10, z: 0 },
            rotation: { x: 0, y: Math.PI / 6, z: 0 },
        },
    },
    projects: {
        desktop: {
            scale: { x: 0.25, y: 0.25, z: 0.25 },
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: Math.PI, y: Math.PI / 3, z: Math.PI },
        },
        mobile: {
            scale: { x: 0.25, y: 0.25, z: 0.25 }, // Matched desktop
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: Math.PI, y: Math.PI / 3, z: Math.PI },
        },
        mobileSmall: {
            scale: { x: 0.25, y: 0.25, z: 0.25 }, // Matched desktop
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: Math.PI, y: Math.PI / 3, z: Math.PI },
        },
    },
    contact: {
        desktop: {
            scale: { x: 0.33, y: 0.33, z: 0.33 },
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: 0, y: 0, z: 0 },
        },
        mobile: {
            scale: { x: 0.33, y: 0.33, z: 0.33 }, // Matched desktop
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: Math.PI, y: Math.PI / 3, z: 0 },
        },
        mobileSmall: {
            scale: { x: 0.33, y: 0.33, z: 0.33 }, // Matched desktop
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: Math.PI, y: Math.PI / 3, z: 0 },
        },
    },
};

export function Skills() {
    const isMobile = useMediaQuery("(max-width: 768px)");
    const isSmallMobile = useMediaQuery("(max-width: 480px)");
    const splineContainer = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const splineWrapperRef = useRef<HTMLDivElement>(null);
    const [splineApp, setSplineApp] = useState<Application | null>(null);
    const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
    const [activeSection, setActiveSection] = useState<string>("skills");
    const [keyboardRevealed, setKeyboardRevealed] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [touchedKey, setTouchedKey] = useState<string | null>(null);

    const keyboardStates = (section: string) => {
        // @ts-ignore
        const sectionStates = STATES[section];
        if (isSmallMobile && sectionStates.mobileSmall) {
            return sectionStates.mobileSmall;
        }
        if (isMobile) {
            return sectionStates.mobile;
        }
        return sectionStates.desktop;
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                }
            },
            {
                threshold: 0.3,
                rootMargin: "0px 0px -100px 0px",
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const handleMouseHover = (e: any) => {
        if (!splineApp || selectedSkill?.name === e.target.name) return;
        if (e.target.name === "body" || e.target.name === "platform") {
            setSelectedSkill(null);
            if (splineApp.getVariable("heading") && splineApp.getVariable("desc")) {
                splineApp.setVariable("heading", "");
                splineApp.setVariable("desc", "");
            }
        } else {
            if (!selectedSkill || selectedSkill.name !== e.target.name) {
                const skill = SKILLS[e.target.name];
                if (skill) {
                    setSelectedSkill(skill);
                }
            }
        }
    };

    const handleKeyDownRef = useRef<(e: any) => void>();

    useEffect(() => {
        handleKeyDownRef.current = (e: any) => {
            if (!splineApp) return;

            const targetName = e.target.name;

            // Ignore body/platform
            if (targetName === "body" || targetName === "platform") {
                return;
            }

            const skill = SKILLS[targetName];
            if (!skill) return;

            // On mobile: toggle selection (tap same key to deselect)
            // On desktop: always select (hover handles deselection)
            if (isMobile) {
                // Use functional update to check current state
                setSelectedSkill((prev) => {
                    const isCurrentlySelected = prev?.name === targetName;

                    if (isCurrentlySelected) {
                        // Deselect on second tap
                        setTouchedKey(null);
                        splineApp.setVariable("heading", "");
                        splineApp.setVariable("desc", "");
                        return null;
                    } else {
                        // Select new skill
                        setTouchedKey(targetName);
                        splineApp.setVariable("heading", skill.label);
                        splineApp.setVariable("desc", skill.shortDescription);
                        soundEffects.playClick();
                        return skill;
                    }
                });
            } else {
                // Desktop: always select on keyDown
                setSelectedSkill(skill);
                splineApp.setVariable("heading", skill.label);
                splineApp.setVariable("desc", skill.shortDescription);
                soundEffects.playClick();
            }
        };
    }, [splineApp, isMobile]);

    // Handle clicks outside the keypad to deselect on mobile
    useEffect(() => {
        if (!isMobile || !splineWrapperRef.current) return;

        const handleClickOutside = (e: MouseEvent | TouchEvent) => {
            const target = e.target as HTMLElement;
            // Check if click is outside the Spline canvas
            // Spline canvas is typically a child of the wrapper
            const canvas = splineWrapperRef.current?.querySelector("canvas");
            if (
                canvas &&
                !canvas.contains(target) &&
                !splineWrapperRef.current.contains(target) &&
                selectedSkill
            ) {
                setSelectedSkill(null);
                setTouchedKey(null);
                if (splineApp) {
                    splineApp.setVariable("heading", "");
                    splineApp.setVariable("desc", "");
                }
            }
        };

        // Use a small delay to avoid conflicts with Spline's event handling
        const timeoutId = setTimeout(() => {
            document.addEventListener("mousedown", handleClickOutside, true);
            document.addEventListener("touchstart", handleClickOutside, true);
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            document.removeEventListener("mousedown", handleClickOutside, true);
            document.removeEventListener("touchstart", handleClickOutside, true);
        };
    }, [isMobile, selectedSkill, splineApp]);

    useEffect(() => {
        if (!selectedSkill || !splineApp) return;
        splineApp.setVariable("heading", selectedSkill.label);
        splineApp.setVariable("desc", selectedSkill.shortDescription);
    }, [selectedSkill, splineApp]);

    useEffect(() => {
        if (!splineApp) return;
        const textDesktopLight = splineApp.findObjectByName("text-desktop");
        const textMobileLight = splineApp.findObjectByName("text-mobile");
        if (!textDesktopLight || !textMobileLight) return;
        if (activeSection !== "skills") {
            textDesktopLight.visible = false;
            textMobileLight.visible = false;
            return;
        }
        if (!isMobile) {
            textDesktopLight.visible = true;
            textMobileLight.visible = false;
        } else {
            textDesktopLight.visible = false;
            textMobileLight.visible = true;
        }
    }, [splineApp, isMobile, activeSection]);

    // Clear mobile-specific state when switching to desktop
    useEffect(() => {
        if (!isMobile) {
            setTouchedKey(null);
        }
    }, [isMobile]);

    useEffect(() => {
        if (!splineApp) return;

        handleGsapAnimations();
        handleSplineInteractions();
    }, [splineApp, isMobile]);

    useEffect(() => {
        if (!splineApp || keyboardRevealed || !isInView) return;
        revealKeyCaps();
    }, [splineApp, keyboardRevealed, activeSection, isInView]);

    // Update keyboard scale and position when screen size changes
    useEffect(() => {
        if (!splineApp || !keyboardRevealed) return;
        const kbd = splineApp.findObjectByName("keyboard");
        if (!kbd) return;

        const states = keyboardStates(activeSection);
        gsap.to(kbd.scale, {
            x: states.scale.x,
            y: states.scale.y,
            z: states.scale.z,
            duration: 0.6,
            ease: "power2.out",
        });

        gsap.to(kbd.position, {
            x: states.position.x,
            y: states.position.y,
            z: states.position.z,
            duration: 0.6,
            ease: "power2.out",
        });

        gsap.to(kbd.rotation, {
            x: states.rotation.x,
            y: states.rotation.y,
            z: states.rotation.z,
            duration: 0.6,
            ease: "power2.out",
        });
    }, [splineApp, keyboardRevealed, activeSection, isMobile, isSmallMobile]);

    const revealKeyCaps = async () => {
        if (!splineApp) return;
        const kbd = splineApp.findObjectByName("keyboard");
        if (!kbd) return;
        kbd.visible = false;
        await sleep(400);
        kbd.visible = true;
        setKeyboardRevealed(true);
        const states = keyboardStates(activeSection);
        gsap.fromTo(
            kbd.scale,
            { x: 0.01, y: 0.01, z: 0.01 },
            {
                x: states.scale.x,
                y: states.scale.y,
                z: states.scale.z,
                duration: 1.5,
                ease: "elastic.out(1, 0.6)",
            }
        );
        // Also set position and rotation
        gsap.set(kbd.position, states.position);
        gsap.set(kbd.rotation, states.rotation);
        const allObjects = splineApp.getAllObjects();
        const keycaps = allObjects.filter((obj) => obj.name === "keycap");
        await sleep(900);
        if (isMobile) {
            const mobileKeyCaps = allObjects.filter(
                (obj) => obj.name === "keycap-mobile"
            );
            mobileKeyCaps.forEach((keycap) => {
                keycap.visible = true;
            });
        } else {
            const desktopKeyCaps = allObjects.filter(
                (obj) => obj.name === "keycap-desktop"
            );
            desktopKeyCaps.forEach(async (keycap, idx) => {
                await sleep(idx * 70);
                keycap.visible = true;
            });
        }
        keycaps.forEach(async (keycap, idx) => {
            keycap.visible = false;
            await sleep(idx * 70);
            keycap.visible = true;
            gsap.fromTo(
                keycap.position,
                { y: 100 },
                { y: 25, duration: 0.5, delay: 0.1, ease: "bounce.out" }
            );
        });
    };

    const handleSplineInteractions = () => {
        if (!splineApp || !handleKeyDownRef.current) return;

        // keyDown works for both mouse clicks and touch taps
        // Using ref ensures we always use the latest handler
        const keyDownHandler = (e: any) => {
            if (handleKeyDownRef.current) {
                handleKeyDownRef.current(e);
            }
        };
        splineApp.addEventListener("keyDown", keyDownHandler);

        // keyUp: clear selection on desktop, but not on mobile (mobile uses toggle)
        if (!isMobile) {
            const keyUpHandler = (e: any) => {
                if (!splineApp) return;
                splineApp.setVariable("heading", "");
                splineApp.setVariable("desc", "");
            };
            splineApp.addEventListener("keyUp", keyUpHandler);
        }

        // Desktop: use hover for preview
        if (!isMobile) {
            splineApp.addEventListener("mouseHover", handleMouseHover);
        }
    };

    const handleGsapAnimations = () => {
        if (!splineApp) return;
        const kbd = splineApp.findObjectByName("keyboard");
        if (!kbd || !splineContainer.current) return;
        gsap.set(kbd.scale, { ...keyboardStates("hero").scale });
        gsap.set(kbd.position, { ...keyboardStates("hero").position });
        gsap.timeline({
            onStart: () => setActiveSection("skills"),
        });
    };

    return (
        <section
            ref={sectionRef}
            id="skills"
            className="w-full bg-obsidian relative overflow-hidden py-12 md:py-24 lg:py-28"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                <div className="flex flex-col items-center justify-center mb-4 md:mb-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-center tracking-wider text-white drop-shadow-xl">
                        Skills
                    </h2>
                    <p className="text-center text-steel/60 text-xs sm:text-sm md:text-base mt-1 md:mt-2 px-2">
                        (hint: {isMobile ? "tap a key" : "press a key"})
                    </p>
                </div>

                <div className="w-full h-[400px] sm:h-[500px] md:h-[650px] lg:h-[700px] relative flex items-center justify-center overflow-hidden">
                    {/* 
                      Scale Transformation Layer:
                      This maintains the "ideal" 1280px desktop resolution and scales it down 
                      for smaller screens, ensuring the 3D scene creates a consistent layout 
                      without squishing or cutting off.
                    */}
                    <div
                        ref={splineWrapperRef}
                        className={cn(
                            "relative shrink-0 flex items-center justify-center",
                            "w-[1280px] h-[700px]", // Fixed reference dimension
                            "origin-center",
                            "transition-transform duration-500 ease-out",

                            // Desktop (>= 1280px): Full Scale
                            "xl:scale-100",

                            // Small Laptop / Large Tablet (1024px - 1279px)
                            "lg:scale-[0.85]",

                            // Tablet (768px - 1023px)
                            "md:scale-[0.65]",

                            // Mobile (Changed based on user feedback)
                            "sm:scale-[0.50]",      // Reduced from 0.75
                            "scale-[0.40]"          // Reduced from 0.65
                        )}
                        style={{
                            pointerEvents: 'auto',
                        }}
                    >
                        <Suspense
                            fallback={
                                <div className="flex h-full w-full items-center justify-center text-steel animate-pulse">
                                    Loading 3D Interface...
                                </div>
                            }
                        >
                            <div className="w-full h-full">
                                <Spline
                                    onLoad={(app) => setSplineApp(app)}
                                    scene="/assets/skills-keyboard.spline"
                                    className="w-full h-full"
                                    style={{
                                        pointerEvents: 'auto',
                                    }}
                                    onMouseDown={(e) => console.log('Spline interaction:', e)}
                                />
                            </div>
                        </Suspense>
                    </div>

                    {/* Description Card - MOBILE ONLY - Only shows when skill is selected */}
                    {selectedSkill && (
                        <>
                            {/* Backdrop - Dismisses on click */}
                            <div
                                className="fixed inset-0 z-40 md:hidden"
                                onClick={() => {
                                    setSelectedSkill(null);
                                    setTouchedKey(null);
                                    if (splineApp) {
                                        splineApp.setVariable("heading", "");
                                        splineApp.setVariable("desc", "");
                                    }
                                }}
                                style={{ pointerEvents: 'auto' }}
                            />

                            {/* Description Sheet */}
                            <div
                                className={cn(
                                    "fixed bottom-0 left-0 right-0 z-50",
                                    "md:hidden",
                                    "bg-charcoal/95 backdrop-blur-md border-t border-neon-blue/30",
                                    "rounded-t-2xl shadow-2xl",
                                    "p-6 pb-8",
                                    "animate-in slide-in-from-bottom duration-300"
                                )}
                                // This prevents clicks on the description from reaching underlying elements or backdrop
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={() => {
                                        setSelectedSkill(null);
                                        setTouchedKey(null);
                                        if (splineApp) {
                                            splineApp.setVariable("heading", "");
                                            splineApp.setVariable("desc", "");
                                        }
                                    }}
                                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                                    aria-label="Close"
                                >
                                    <svg className="w-5 h-5 text-steel/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                <div className="w-12 h-1 bg-steel/30 rounded-full mx-auto mb-4" />

                                <h3 className="text-xl font-bold text-neon-blue mb-3">
                                    {selectedSkill.label}
                                </h3>
                                <p className="text-base text-steel leading-relaxed">
                                    {selectedSkill.shortDescription}
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Skills;
