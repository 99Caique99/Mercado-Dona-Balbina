        lucide.createIcons();

        // 1. Lenis (Smooth Scroll)
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        gsap.registerPlugin(ScrollTrigger);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time)=>{ lenis.raf(time * 1000) });
        gsap.ticker.lagSmoothing(0);

        // 2. Custom Cursor
        const cursor = document.getElementById('custom-cursor');
        const hoverTriggers = document.querySelectorAll('.hover-trigger, a, button, .accordion-item');

        if(window.innerWidth > 768) {
            document.addEventListener('mousemove', (e) => {
                gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power2.out" });
            });
            hoverTriggers.forEach(trigger => {
                trigger.addEventListener('mouseenter', () => cursor.classList.add('cursor-grow'));
                trigger.addEventListener('mouseleave', () => cursor.classList.remove('cursor-grow'));
            });
        }

        // 3. EFEITOS DE ENTRADA
        window.addEventListener('load', () => {
            const tl = gsap.timeline();
            
            tl.to("#loader-bar", { width: "100%", duration: 1.2, ease: "expo.inOut" })
              .to("#loader-text", { y: "0%", duration: 0.8, ease: "power3.out" }, "-=0.4")
              .to("#preloader", {
                  yPercent: -100, 
                  duration: 1.2,
                  ease: "expo.inOut",
                  delay: 0.3
              })
              .from(".hero-title", {
                  y: 50,
                  opacity: 0,
                  duration: 1.5,
                  stagger: 0.2,
                  ease: "power4.out"
              }, "-=0.8")
              .from(".hero-img-wrapper", {
                  y: 150,
                  rotation: (i) => i === 0 ? 8 : -8, 
                  opacity: 0,
                  duration: 1.8,
                  stagger: 0.2,
                  ease: "expo.out"
              }, "-=1.2")
              .from(".hero-img-wrapper img", {
                  scale: 1.6, 
                  duration: 1.8,
                  stagger: 0.2,
                  ease: "expo.out"
              }, "-=1.8") 
              .to(["#head-1", "#head-2", "#head-3"], {
                  y: 0,
                  opacity: 1,
                  duration: 1,
                  stagger: 0.1,
                  ease: "power2.out"
              }, "-=1.2");
        });

        // 4. Parallax Imagens Hero MouseMove
        if(window.innerWidth > 768) {
            const parallaxImgs = document.querySelectorAll('.hero-img-wrapper');
            document.addEventListener("mousemove", (e) => {
                const x = (window.innerWidth / 2 - e.pageX);
                const y = (window.innerHeight / 2 - e.pageY);
                parallaxImgs.forEach(img => {
                    const speed = img.getAttribute('data-speed');
                    gsap.to(img, { x: x * speed, y: y * speed, duration: 1, ease: "power2.out" });
                });
            });
        }

        // 5. Marquee Anim
        gsap.to(".marquee-content", { xPercent: -100, repeat: -1, duration: 15, ease: "linear" });

        // 6. Reveal About Section
        gsap.from("#about-text-1", { scrollTrigger: { trigger: "#about-text-1", start: "top 80%" }, y: 50, opacity: 0, duration: 1.2, ease: "power3.out" });
        gsap.from("#about-text-2", { scrollTrigger: { trigger: "#about-text-2", start: "top 85%" }, y: 30, opacity: 0, duration: 1.2, ease: "power3.out" });
        gsap.to("#about-img img", { scrollTrigger: { trigger: "#about-img", start: "top bottom", end: "bottom top", scrub: true }, scale: 1.2, ease: "none" });

        // 7. Lógica do Acordeão (Touch/Hover no Desktop, Scroll-driven no Mobile)
        const accordions = document.querySelectorAll('.accordion-item');
        
        if (window.innerWidth > 768) {
            // Lógica Desktop: Clicar ou Passar o rato
            accordions.forEach(acc => {
                acc.addEventListener('mouseenter', () => {
                    accordions.forEach(sibling => sibling.classList.remove('active'));
                    acc.classList.add('active');
                });
            });
        } else {
            // Lógica Mobile: Acionado puramente pelo Scroll do utilizador!
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        accordions.forEach(a => a.classList.remove('active'));
                        entry.target.classList.add('active');
                    }
                });
            }, {
                rootMargin: "-40% 0px -40% 0px"
            });

            accordions.forEach(acc => observer.observe(acc));
        }

        // 8. Horizontal Scroll Gallery
        if(window.innerWidth > 768) {
            let horizontalWrapper = document.getElementById('horizontal-wrapper');
            let horizontalContainer = document.getElementById('horizontal-container');
            gsap.to(horizontalContainer, {
                x: () => -(horizontalContainer.scrollWidth - window.innerWidth),
                ease: "none",
                scrollTrigger: { trigger: horizontalWrapper, pin: true, scrub: 1, end: () => "+=" + horizontalContainer.scrollWidth }
            });
        }

        // 9. Galeria Mobile com Novos Efeitos Awwwards (Sem sobreposição)
        if(window.innerWidth <= 768) {
            
            // Animar o Título da Galeria
            gsap.from(".mobile-gal-title", {
                scrollTrigger: { trigger: ".mobile-gal-title", start: "top 85%" },
                y: 50, opacity: 0, duration: 1.2, ease: "power3.out"
            });

            const mobileImgs = document.querySelectorAll('.mobile-gal-img');
            mobileImgs.forEach((img) => {
                const directionX = parseFloat(img.getAttribute('data-direction') || 0);
                const shouldScale = img.getAttribute('data-scale') !== null;
                
                // Animação complexa do container (Clip-path expandindo + movimento)
                gsap.fromTo(img, 
                    { 
                        clipPath: "inset(15% 15% 15% 15% round 16px)", // Inicia retraída
                        opacity: 0, 
                        x: directionX, 
                        y: 40,
                        scale: shouldScale ? 0.9 : 1
                    },
                    {
                        scrollTrigger: {
                            trigger: img,
                            start: "top 85%",
                        },
                        clipPath: "inset(0% 0% 0% 0% round 16px)", // Expande para revelar tudo
                        opacity: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        duration: 1.4,
                        ease: "expo.out"
                    }
                );
                
                // Animação das etiquetas (badges) flutuantes
                const badge = img.nextElementSibling;
                if(badge && badge.classList.contains('mobile-gal-badge')) {
                    gsap.from(badge, {
                        scrollTrigger: {
                            trigger: img,
                            start: "top 70%",
                        },
                        y: 20, opacity: 0, duration: 0.8, delay: 0.3, ease: "back.out(1.7)"
                    });
                }
                
                // Efeito Parallax internamente intensificado
                const innerImg = img.querySelector('.mobile-img-inner');
                if(innerImg) {
                    gsap.to(innerImg, {
                        scrollTrigger: {
                            trigger: img,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true
                        },
                        y: 80, // Movimento maior
                        scale: 1.05, // Cria um leve zoom-out enquanto desliza
                        ease: "none"
                    });
                }
            });
        }
