if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

window.scrollTo(0, 0);
gsap.registerPlugin(SplitText, ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    const swiper = new Swiper('.hero-swiper', {
        loop: true,
        speed: 1200,
        autoplay: { delay: 5000 },
        navigation: { nextEl: '.nav-next', prevEl: '.nav-prev' },
        on: {
            init: function () { animate(this); },
            slideChangeTransitionStart: function () { animate(this); }
        }
    });
    const collectinSwiper = new Swiper('.collection-swiper', {
        loop: true,
        centeredSlides: true,

        speed: 4000, // higher = smoother & slower continuous movement



        freeMode: true,
        freeModeMomentum: false,

        slidesPerView: 1.2,
        spaceBetween: 24,

        breakpoints: {
            768: {
                slidesPerView: 2.5,
            },
            1024: {
                slidesPerView: 3.5,
            },
            1280: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
        },
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        grabCursor: true,
    });
    function pageTitle(){
        const section = document.querySelector('[data-gsap="page-title-content"]');
        if (!section) return;
        const tagEl = section.querySelector('.anim-tag');
        const titleEl = section.querySelector('.anim-title');
        const tagSplit = new SplitText(tagEl, { type: "chars, lines", linesClass: "overflow-hidden" });
        const titleSplit = new SplitText(titleEl, { type: "chars, lines", linesClass: "overflow-hidden" });
        const tl = gsap.timeline();
        tl.from(tagSplit.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        })
            .from(titleSplit.chars, {
                yPercent: 100,
                duration: 1,
                stagger: 0.02,
                ease: "expo.out"
            }, "-=0.5");

    }
    
    function animate(instance) {
        const slide = instance.slides[instance.activeIndex];
        const tagEl = slide.querySelector('.anim-tag');
        const titleEl = slide.querySelector('.anim-title');
        const desc = slide.querySelector('.anim-desc');
        const btn = slide.querySelector('.anim-btn');

        const tagSplit = new SplitText(tagEl, { type: "chars, lines", linesClass: "overflow-hidden" });
        const titleSplit = new SplitText(titleEl, { type: "chars, lines", linesClass: "overflow-hidden" });

        const tl = gsap.timeline();

        gsap.set([desc, btn], { opacity: 0, y: 20 });

        tl.from(tagSplit.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        })
            .from(titleSplit.chars, {
                yPercent: 100,
                duration: 1,
                stagger: 0.02,
                ease: "expo.out"
            }, "-=0.5")
            .to([desc, btn], {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1
            }, "-=0.4");
    }

    function initCollectionAnimation() {

        const section = document.querySelector('[data-gsap="collection-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="title"]');
        const text = section.querySelector('[data-gsap="text"]');
        const slides = section.querySelectorAll('.swiper-slide-active, .swiper-slide-next, .swiper-slide');

        const splitTitle = new SplitText(title, { type: "words, chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            }
        });

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            rotateX: -90,
            stagger: 0.04,
            duration: 0.8,
            ease: "power2.out"
        })
            .from(text, {
                opacity: 0,
                duration: 0.6
            }, "-=0.4");
    }
    function initContactSectionAnimation(){
        const section = document.querySelector('[data-gsap="contact-section"]');
        if (!section) return;
        const leftbox = document.querySelector('[data-gsap="left-side"]');
        const rightbox = document.querySelector('[data-gsap="right-side"]');
        const contactInfo= leftbox.querySelectorAll('.contact-location-info')
        const subtag = leftbox.querySelectorAll('.anim-tag1')
        const title = leftbox.querySelectorAll('.anim-title')
        const formGroup = rightbox.querySelectorAll('.anim-form-group')
        const tagRight = rightbox.querySelectorAll('.anim-tag1');
        const titleRight = rightbox.querySelectorAll('.anim-title');
        const tagSplit = new SplitText(subtag, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitTitle = new SplitText(title, { type: "words, chars" });
        const tagSplitRight = new SplitText(tagRight, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitTitleRight = new SplitText(titleRight, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        })
        const tlt = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        })
        tl.from(leftbox, {
            opacity: 0,
            y: 100,
            stagger: 0.02,
            duration: 0.6,
            ease: "power2.out"
        }).from(tagSplit.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        }, "-=0.6").from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.6,
                ease: "power2.out"
            }, "-=0.8").from(contactInfo, {
            opacity: 0,
            y: 60,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out"
        }, "-=0.8")
        tlt.from(rightbox, {
            opacity: 0,
            y: 100,
            stagger: 0.02,
            duration: 0.8,
            ease: "power2.out"
        }).from(tagSplitRight.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        }, "-=0.6").from(splitTitleRight.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.6,
                ease: "power2.out"
            }, "-=0.8").from(formGroup, {
            opacity: 0,
            y: 60,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out"
        }, "-=0.8")


        const sectionMap = document.querySelector('[data-gsap="maps"]');
        if (!sectionMap) return;
        const subtagMap = sectionMap.querySelector('.anim-tag1');
        const titleMap = sectionMap.querySelector('.anim-title');
        const mapContainer = sectionMap.querySelectorAll('.anim-map');
        const splitTagMap = new SplitText(subtagMap, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitTitleMap = new SplitText(titleMap, { type: "words, chars" });
        const tltt = gsap.timeline({
            scrollTrigger: {
                trigger: sectionMap,
                start: "top 90%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        })
        tltt.from(splitTagMap.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        }).from(splitTitleMap.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.6,
                ease: "power2.out"
            }, "-=0.8").from(mapContainer, {
            opacity: 0,
            y: 60,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out"
        }, "-=0.8")
    }
    function initProductPageanimation(){
        const productSection = document.querySelector('[data-gsap="product-main"]');
        if (!productSection) return;
        const productMainTag = productSection.querySelector('.anim-tag1');
        const productMainTitle = productSection.querySelector('.anim-title');
        const productMainPara = productSection.querySelector('.anim-para');
        const productMainImg = productSection.querySelector('.anim-img');
        const productMainCta = productSection.querySelector('.product-cta');
        const splitProductMainTag = new SplitText(productMainTag, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitProductMainTitle = new SplitText(productMainTitle, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:productSection,
                start:"top 70%",
                toggleActions: "play none none none"
            }
        });
        const ttl = gsap.timeline({
            scrollTrigger:{
                trigger:productSection,
                start:"top 70%",
                toggleActions: "play none none none"
            }
        });
        tl.from(splitProductMainTag.chars, {
            yPercent: 100,
            duration: 0.4,
            stagger: 0.03,
            ease: "power4.out"
        }).from(splitProductMainTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.8").from(productMainPara, {
                opacity:0,
                y:40,
                duration:0.4,
                ease:'power2.out'
            }, "-=0.8").from(productMainCta, {
                opacity:0,
                y:40,
                duration:0.4,
                ease:"power2.out"
            }, "-=0.6");
        ttl.from(productMainImg, {
                scaleX: 0,             // Start with 0 width (scaled)
                transformOrigin: "left center", // Anchor the growth to the left side
                opacity: 0,
                duration: 0.8, 
                delay:0.2,        // Slightly longer looks better for expansion
                ease: "expo.out",
                clearProps: "transform" // Important: removes the scale after so hover effects still work
            });
    }
    function initProductOptionAnimation(){
        const productOptionSection = document.querySelector('[data-gsap="product-options"]');
        if (!productOptionSection) return;
        const productOptionTag = productOptionSection.querySelector('.anim-tag1');
        const productOptionTitle = productOptionSection.querySelector('.anim-title');
        const productOptionpara = productOptionSection.querySelector('.anim-para');
        const productOptioncard = productOptionSection.querySelectorAll('.anim-card');
        const splitProductOptionTag = new SplitText(productOptionTag, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitProductOptionTitle = new SplitText(productOptionTitle, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:productOptionSection,
                start:"top 70%",
                toggleActions: "play none none none"
            }
        });
        tl.from(splitProductOptionTag.chars, {
            yPercent: 100,
            duration: 0.4,
            stagger: 0.03,
            ease: "power4.out"
        }).from(splitProductOptionTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.6").from(productOptionpara, {
                opacity:0,
                x:-20,
                duration:0.4,
                ease:'power2.out'
            }, "-=0.8").from(productOptioncard, {
                opacity:0,
                y:40,
                stagger: 0.1,
                duration:0.8,
                ease:'power2.out'
            }, "-=0.4")
    }
    function initLocksSectionAnimation() {
        const section = document.querySelector('[data-gsap="product-detail-section"]');
        if (!section) return;
        const header = section.querySelector('[data-gsap="product-detail-header"]');
        if (header) {
            const subTag = header.querySelector('.anim-tag1');
            const title = header.querySelector('.anim-title');
            const para = header.querySelector('.anim-para')
            const splitTag = new SplitText(subTag, { type: "chars, lines", linesClass: "overflow-hidden" });
            const splitTitle = new SplitText(title, { type: "words, chars" });
            gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    toggleActions: "play none none none"
                }
            }).from(splitTag.chars, {
                yPercent: 100,
                duration: 0.4,
                stagger: 0.03,
                ease: "power4.out"
            }).from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.6").from(para, {
                opacity: 0,
                x: -20,
                duration: 0.4,
                ease: 'power2.out'
            }, "-=0.8")
        }
        

        const rows = section.querySelectorAll('[data-gsap="product-detail-row"]');
 
        rows.forEach((row) => {
            const imgs = row.querySelectorAll('.anim-img');
            const title = row.querySelector('.anim-title');
            const para = row.querySelector('.anim-para');
            const splitTitle = new SplitText(title, { type: "words, chars" });
            gsap.timeline({
                scrollTrigger: {
                    trigger: row,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            })
                .from(imgs, {
                    opacity: 0,
                    scaleX: 0,             // Start with 0 width (scaled)
                    transformOrigin: "right center",
                    duration: 0.9,
                    ease: "power2.out"
                })
                .from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.8").from(para, {
                opacity:0,
                y:40,
                duration:0.4,
                ease:'power2.out'
            })
        });
    }
    function initLocksSectionAnimation1() {
        const section = document.querySelector('[data-gsap="product-detail-section1"]');
        if (!section) return;
        const header = section.querySelector('[data-gsap="product-detail-header"]');
        if (header) {
            const subTag = header.querySelector('.anim-tag1');
            const title = header.querySelector('.anim-title');
            const para = header.querySelector('.anim-para')
            const splitTag = new SplitText(subTag, { type: "chars, lines", linesClass: "overflow-hidden" });
            const splitTitle = new SplitText(title, { type: "words, chars" });
            gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    toggleActions: "play none none none"
                }
            }).from(splitTag.chars, {
                yPercent: 100,
                duration: 0.4,
                stagger: 0.03,
                ease: "power4.out"
            }).from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.6").from(para, {
                opacity: 0,
                x: -20,
                duration: 0.4,
                ease: 'power2.out'
            }, "-=0.8")
        }
        

        const rows = section.querySelectorAll('[data-gsap="product-detail-row"]');
 
        rows.forEach((row) => {
            const imgs = row.querySelectorAll('.anim-img');
            const title = row.querySelector('.anim-title');
            const para = row.querySelector('.anim-para');
            const splitTitle = new SplitText(title, { type: "words, chars" });
            gsap.timeline({
                scrollTrigger: {
                    trigger: row,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            })
                .from(imgs, {
                    opacity: 0,
                    scaleX: 0,             // Start with 0 width (scaled)
                    transformOrigin: "right center",
                    duration: 0.9,
                    ease: "power2.out"
                })
                .from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.8").from(para, {
                opacity:0,
                y:40,
                duration:0.4,
                ease:'power2.out'
            })
        });
    }
    
    function initProductPartnerAnimation(){
        const productOptionSection = document.querySelector('[data-gsap="product-partners"]');
        if (!productOptionSection) return;
        const productOptionTag = productOptionSection.querySelector('.anim-tag1');
        const productOptionTitle = productOptionSection.querySelector('.anim-title');
        const productOptionpara = productOptionSection.querySelector('.anim-para');
        const productOptioncard = productOptionSection.querySelectorAll('.anim-card');
        const splitProductOptionTag = new SplitText(productOptionTag, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitProductOptionTitle = new SplitText(productOptionTitle, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:productOptionSection,
                start:"top 80%",
                toggleActions: "play none none none"
            }
        });
        tl.from(splitProductOptionTag.chars, {
            yPercent: 100,
            duration: 0.4,
            stagger: 0.03,
            ease: "power4.out"
        }).from(splitProductOptionTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.6").from(productOptionpara, {
                opacity:0,
                x:-20,
                duration:0.4,
                ease:'power2.out'
            }, "-=0.6").from(productOptioncard, {
                opacity:0,
                y:40,
                stagger: 0.08,
                duration:0.8,
                ease:'power2.out'
            },"-=0.8")
    }
    function initFaqsAnimation(){
        const section = document.querySelector('[data-gsap="faq"]');
        if (!section) return;
        const subTag = section.querySelector('.anim-tag1');
        const title = section.querySelector('.anim-title');
        const faq = section.querySelectorAll('.anim-faq');
        const splitTag = new SplitText(subTag, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitTitle = new SplitText(title, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:section,
                start:"top 70%",
                toggleActions: "play none none none"
            }
        });
        tl.from(splitTag.chars, {
            yPercent: 100,
            duration: 0.4,
            stagger: 0.02,
            ease: "power4.out"
        }).from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.6").from(faq, {
                opacity:0,
                y:40,
                stagger:0.08,
                duration:1,
                ease:'power2.out'
            })

    }
    function initAboutPageAnimation() {
        const section = document.querySelector('[data-gsap="about-page"]');
        if (!section) return;
        const title = section.querySelector('.anim-title');
        const subtext = section.querySelector('.anim-tag');
        const para = section.querySelectorAll('.anim-para');
        const cta = section.querySelector('.cta');
        const infoBlocks = section.querySelectorAll('[data-gsap="foundation"]');
        const tagSplit = new SplitText(subtext, { type: "chars, lines", linesClass: "overflow-hidden" });
        const splitTitle = new SplitText(title, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        });
        const tlt = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        });
        tl.from(tagSplit.chars, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out"
        }).from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.02,
                duration: 0.6,
                ease: "power2.out"
            }, "-=0.8").from(para, {
                opacity: 0,
                y: 20,
                duration: 0.6,
                stagger: 0.1,
                ease: "power2.out"
            }, "-=1") .from(cta, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.4");
            tlt.from(infoBlocks, {
                opacity: 0,
                x: 30,
                duration: 0.6,
                stagger: 0.15,
                ease: "power2.out"
            }, );
    }
    
    function initAboutSectionAnimation() {
        const section = document.querySelector('[data-gsap="about-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="about-title"]');
        const para = section.querySelector('[data-gsap="about-para"]');
        const imgBox = section.querySelector('[data-gsap="about-img-box"]');

        // Split title into words/lines for a smooth reveal
        const splitTitle = new SplitText(title, { type: "words, chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%", // Trigger when section is 70% from top
                toggleActions: "play none none none"
            }
        });
        

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            stagger: 0.04,
            duration: 0.8,
            ease: "power2.out"
        })
            .from(para, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power2.out"
            }, "-=1")
            .from(imgBox, {
                scaleX: 0,             // Start with 0 width (scaled)
                transformOrigin: "right center", // Anchor the growth to the left side
                opacity: 0,
                duration: 0.8,         // Slightly longer looks better for expansion
                ease: "expo.out",
                clearProps: "transform" // Important: removes the scale after so hover effects still work
            }, "-=0.8");
    }
    function initWorkSectionAnimation() {
        const section = document.querySelector('[data-gsap="work-section"]');
        if (!section) return;

        const subText = section.querySelector('[data-gsap="work-sub"]');
        const title = section.querySelector('[data-gsap="work-title"]');
        const para = section.querySelector('[data-gsap="work-para"]');
        const cards = section.querySelectorAll('[data-gsap="work-card"]');

        const splitTitle = new SplitText(title, { type: "words, chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 75%",
                toggleActions: "play none none none"
            }
        });

        tl.from(subText, {
            opacity: 0,
            y: -20,
            duration: 0.5
        })
            .from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.04,
                duration: 1,
                ease: "power2.out"
            }, "-=0.2")
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.6
            }, "-=0.8")
            .from(cards, {
                opacity: 0,
                y: 40,
                scale: 0.95,
                stagger: 0.08,
                duration: 0.8,
                ease: "back.out(1.4)"
            }, "-=0.4");
    }
    function initMetricsAnimation() {
        const section = document.querySelector('[data-gsap="metrics-section"]');
        if (!section) return;
        const subText = section.querySelector('[data-gsap="metrics-sub"]')
        const title = section.querySelector('[data-gsap="metrics-title"]')
        const para = section.querySelector('[data-gsap="metrics-para"]')
        const counters = section.querySelectorAll('[data-gsap="counter"]');
        const labels = section.querySelectorAll('[data-gsap="metric-label"]');
        const splitTitle = new SplitText(title, { type: "words, chars" });
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        });

        // 1. Fade in all labels together
        tl.from(subText, {
            opacity: 0,
            y: -20,
            duration: 0.4
        }).from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.04,
                duration: 1,
                ease: "power2.out"
            }, "-=0.2")
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.6
            }, "-=1")
        tl.from(labels, {
            opacity: 0,
            y: 40,
            duration: 0.6,
            ease: "power2.out"
        });

        // 2. Animate all numbers starting AT THE SAME TIME
        counters.forEach((counter, index) => {
            const targetValue = parseInt(counter.innerText);

            tl.from(counter, {
                innerText: 0,
                duration: 2,
                ease: "power2.out",
                snap: { innerText: 1 },
                onUpdate: function () {
                    counter.innerHTML = Math.ceil(this.targets()[0].innerText);
                }
            }, index === 0 ? "-=1" : "<");
            // "<" tells GSAP to start this tween at the same time as the previous one
        });
    }

    function initPartnerSectionAnimation() {
        const section = document.querySelector('[data-gsap="partner-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="partner-title"]');
        const para = section.querySelector('[data-gsap="partner-para"]');

        const splitTitle = new SplitText(title, { type: "words, chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            stagger: 0.04,
            duration: 1,
            ease: "power3.out"
        })
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.8
            }, "-=0.6");
    }
    function initWhySectionAnimation() {
        const section = document.querySelector('[data-gsap="why-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="why-title"]');
        const para = section.querySelector('[data-gsap="why-para"]');
        const items = section.querySelectorAll('[data-gsap="why-item"]');

        const splitTitle = new SplitText(title, { type: "chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            stagger: 0.04,
            duration: 1,
            ease: "power2.out"
        })
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.8
            }, "-=1")
            .from(items, {
                opacity: 0,
                y: 80,
                stagger: 0.08,
                duration: 1,
                ease: "back.out(1.2)" // Gives a subtle bounce
            }, "-=0.6");
    }
    function initCtaSectionAnimation() {
        const section = document.querySelector('[data-gsap="cta-section"]');
        if (!section) return;

        const logo = section.querySelector('[data-gsap="cta-logo"]');
        const title = section.querySelector('[data-gsap="cta-title"]');
        const para = section.querySelector('[data-gsap="cta-para"]');
        const formCard = section.querySelector('[data-gsap="cta-form-card"]');
        const formFields = section.querySelectorAll('[data-gsap="form-field"]');

        const splitTitle = new SplitText(title, { type: "chars, words" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play none none none"
            }
        });

        // Left side reveal
        tl.from(logo, {
            opacity: 0,
            x: -30,
            duration: 0.8
        })
            .from(splitTitle.chars, {
                opacity: 0,
                x: -20,
                stagger: 0.04,
                duration: 1,
                ease: "power2.out"
            }, "-=0.4")
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.8
            }, "-=0.6")

            // Form Card "Pop" reveal
            .from(formCard, {
                opacity: 0,
                scale: 0.9,
                y: 80,
                duration: 1,
                ease: "back.out(1.4)"
            }, "-=0.8")

            // Individual fields slide up in sequence
            .from(formFields, {
                opacity: 0,
                y: 30,
                stagger: 0.08,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.5");
    }
    function initProjectsAnimation() {
        const section = document.querySelector('[data-gsap="projects-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="projects-title"]');
        const para = section.querySelector('[data-gsap="projects-para"]');
        const items = section.querySelectorAll('[data-gsap="project-item"]');
        const cta = section.querySelector('[data-gsap="projects-cta"]');

        const splitTitle = new SplitText(title, { type: "chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            stagger: 0.04,
            duration: 0.8,
            ease: "power2.out"
        })
            .from(para, {
                opacity: 0,
                y: 20,
                duration: 0.6
            }, "-=0.4")
            .from(items, {
                opacity: 0,
                y: 60,
                stagger: 0.2,
                duration: 1.2,
                ease: "expo.out"
            }, "-=0.4")
            .from(section.querySelectorAll('[data-gsap="project-info"]'), {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }, "-=1.0")
            .from(cta, {
                opacity: 0,
                scale: 0.9,
                duration: 0.6
            }, "-=0.2");
    }
    function initBlogSectionAnimation() {
        const section = document.querySelector('[data-gsap="blog-section"]');
        if (!section) return;

        const title = section.querySelector('[data-gsap="blog-title"]');
        const para = section.querySelector('[data-gsap="blog-para"]');
        const cards = section.querySelectorAll('[data-gsap="blog-card"]');
        const cta = section.querySelector('[data-gsap="blog-cta"]');

        // Split text for high-end feel
        const splitTitle = new SplitText(title, { type: "chars" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });
        

        tl.from(splitTitle.chars, {
            opacity: 0,
            x: -20,
            stagger: 0.04,
            duration: 1,
            ease: "power2.out"
        })
            .from(para, {
                opacity: 0,
                y: 80,
                duration: 0.8
            }, "-=1")
            // Stagger the cards so they pop in one by one
            .from(cards, {
                opacity: 0,
                y: 80,
                stagger: 0.08,
                duration: 1,
                ease: "power3.out"
            }, "-=0.4")
            // The CTA button appears with a slight bounce
            .from(cta, {
                opacity: 0,
                scale: 0.8,
                duration: 0.8,
                ease: "back.out(1.7)"
            }, "-=0.6");
    }

    // Initialize
    initCollectionAnimation()
    initAboutSectionAnimation();
    initWorkSectionAnimation()
    initMetricsAnimation()
    initPartnerSectionAnimation()
    initWhySectionAnimation()
    initProjectsAnimation()
    initCtaSectionAnimation()

    initBlogSectionAnimation()
    pageTitle()
    initAboutPageAnimation()
    initContactSectionAnimation()
    initProductPageanimation()
    initProductOptionAnimation()
    initProductPartnerAnimation()
    initLocksSectionAnimation()
    initLocksSectionAnimation1()
    initFaqsAnimation()
});


const partnerSwiper = new Swiper('.partner-swiper', {
    loop: true,
    slidesPerView: 1.5,
    spaceBetween: 18,


    speed: 4000, // BIG number = slow continuous motion

    autoplay: {
        delay: 0,
        //reverseDirection: true,
    },
    breakpoints: {
        480: {
            slidesPerView: 1,
            spaceBetween: 12,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1280: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    },
    freeMode: true,             // KEY: removes snapping
    freeModeMomentum: false,
    grabCursor:true     // optional (true if you want drag)
});

const testimonialSwiper = new Swiper(".testimonial-swiper", {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 1000,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 2.5,
        },
        1280: {
            slidesPerView: 3,
        },
    },
});


const cards = document.querySelectorAll('.accordion-card');
let activeIndex = 0;
let autoRotateTimer;
const ROTATION_DELAY = 4500;

function updateActiveCard(index) {
    // Only trigger active state logic on screens larger than mobile
    if (window.innerWidth >= 768) {
        cards.forEach((card, i) => {
            if (i === index) card.classList.add('active');
            else card.classList.remove('active');
        });
        activeIndex = index;
    }
}

function startRotation() {
    if (window.innerWidth < 768) return;
    stopRotation();
    autoRotateTimer = setInterval(() => {
        activeIndex = (activeIndex + 1) % cards.length;
        updateActiveCard(activeIndex);
    }, ROTATION_DELAY);
}

function stopRotation() {
    clearInterval(autoRotateTimer);
}

cards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        stopRotation();
        updateActiveCard(index);
    });
    card.addEventListener('mouseleave', () => startRotation());
});

window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
        stopRotation();
        cards.forEach(c => c.classList.remove('active'));
    } else {
        startRotation();
    }
});

// Initialize desktop behavior
updateActiveCard(0);
startRotation();