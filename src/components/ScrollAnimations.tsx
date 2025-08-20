import { useEffect } from 'react';

const ScrollAnimations: React.FC = () => {
  useEffect(() => {
    // Dynamic import to avoid SSR issues
    const initAnimations = async () => {
      const gsapModule = await import('gsap');
      const ScrollTriggerModule = await import('gsap/ScrollTrigger');
      
      const gsap = gsapModule.default || gsapModule;
      const ScrollTrigger = ScrollTriggerModule.ScrollTrigger || ScrollTriggerModule.default;
      
      if (gsap && ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        
        // Animate sections on scroll
        gsap.utils.toArray('.animate-on-scroll').forEach((element: any) => {
          gsap.fromTo(element, 
            {
              y: 100,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse',
              }
            }
          );
        });

        // Parallax effect for background elements
        gsap.utils.toArray('.parallax').forEach((element: any) => {
          gsap.to(element, {
            yPercent: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          });
        });

        // Stagger animations for grid items
        ScrollTrigger.batch('.stagger-item', {
          onEnter: (batch) => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            overwrite: true,
            duration: 0.8,
            ease: 'power3.out'
          }),
          onLeave: (batch) => gsap.to(batch, {
            opacity: 0,
            y: 100,
            stagger: 0.15,
            overwrite: true,
            duration: 0.5
          }),
          onEnterBack: (batch) => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            overwrite: true,
            duration: 0.8
          }),
          onLeaveBack: (batch) => gsap.to(batch, {
            opacity: 0,
            y: -100,
            stagger: 0.15,
            overwrite: true,
            duration: 0.5
          })
        });

        // Refresh ScrollTrigger on load
        ScrollTrigger.refresh();

        // Cleanup
        return () => {
          ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
        };
      }
    };

    initAnimations();
  }, []);

  return null;
};

export default ScrollAnimations;