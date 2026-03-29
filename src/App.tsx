import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [carouselPage, setCarouselPage] = React.useState(0);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Reveal animations for sections
    const sections = containerRef.current.querySelectorAll('section');
    sections.forEach((section) => {
      const headline = section.querySelector('h2');
      const content = section.querySelector('p, .grid, .flex');

      if (headline) {
        gsap.fromTo(headline,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headline,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      if (content) {
        gsap.fromTo(content,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1.2,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: content,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    });

    // ODISHA Train Transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".transition-trigger",
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1,
      }
    });

    tl.to(".transition-section", { opacity: 1, duration: 0.2 })
      .fromTo(".transition-bg",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.6, ease: "power2.inOut" }
      )
      .fromTo(".train-row",
        { x: "-100%" },
        { x: "100%", duration: 3, ease: "none", stagger: { amount: 0.5, from: "center" } },
        "-=0.2"
      )
      .fromTo(".focal-odisha",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" },
        "-=1.5"
      )
      .to(".transition-section", {
        y: "-100%",
        duration: 1.2,
        ease: "power2.inOut"
      }, "+=0.2")
      .fromTo("#narrative-section",
        { y: "100vh", opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.inOut" },
        "<"
      )
      .fromTo(".sunrise-glow",
        { opacity: 0, scale: 0.5 },
        { opacity: 0.3, scale: 1.5, duration: 2, ease: "power2.out" },
        "-=0.5"
      );

    // Culinary Section - Horizontal Image Push
    const culinaryImages = gsap.utils.toArray<HTMLElement>('.culinary-slide');
    if (culinaryImages.length > 1) {
      culinaryImages.forEach((slide, i) => {
        if (i === 0) return; // first slide is already visible
        ScrollTrigger.create({
          trigger: '#culinary-section',
          start: () => `top+=${i * (window.innerHeight * 0.8)} top`,
          end: () => `top+=${(i + 0.8) * (window.innerHeight * 0.8)} top`,
          scrub: 1,
          onUpdate: (self) => {
            const prev = culinaryImages[i - 1];
            const progress = self.progress;
            gsap.set(prev, { x: `-${progress * 100}%` });
            gsap.set(slide, { x: `${100 - progress * 100}%` });
          },
        });
      });
    }

    // Footer Reveal - Slides over the culinary section
    gsap.fromTo("footer",
      { y: "100%" },
      {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#culinary-section",
          start: "bottom bottom",
          end: "+=100%",
          scrub: true,
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen && menuContainerRef.current) {
      const menuItems = menuContainerRef.current.querySelectorAll('.menu-item');
      gsap.fromTo(
        menuItems,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15
        }
      );
    }
  }, [isMenuOpen]);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="bg-slate-950">
      {/* Individual Text Buttons */}
      <div className={`fixed top-10 left-10 z-50 flex items-center transition-all duration-700 ease-in-out ${isScrolled ? 'gap-0' : 'gap-10'}`}>
        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white flex items-center space-x-2 transition-all duration-500 group z-50 hover:opacity-70"
          >
            <span className="material-symbols-outlined transition-transform duration-500" data-icon="menu">{isMenuOpen ? 'close' : 'menu'}</span>
            <span className="font-label text-sm font-semibold uppercase tracking-widest">{isMenuOpen ? 'Close' : 'Menu'}</span>
          </button>

          {/* Small Popup Menu */}
          <div ref={menuContainerRef} className={`absolute top-full left-0 mt-4 bg-white/95 backdrop-blur-md rounded-lg shadow-xl border border-white/20 transition-all duration-300 origin-top-left overflow-y-auto w-[440px] h-[900px] ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
            <nav className="flex flex-col py-6 px-4">
              <a href="#heritage-section" onClick={() => setIsMenuOpen(false)} className="menu-item px-5 py-4 text-primary hover:bg-black/5 transition-colors font-headline text-2xl opacity-0">Discover Heritage</a>
              <a href="#culinary-section" onClick={() => setIsMenuOpen(false)} className="menu-item px-5 py-4 text-primary hover:bg-black/5 transition-colors font-headline text-2xl opacity-0">Taste of Odisha</a>
              <a href="#cultural-section" onClick={() => setIsMenuOpen(false)} className="menu-item px-5 py-4 text-primary hover:bg-black/5 transition-colors font-headline text-2xl opacity-0">Culture & Arts</a>
              <a href="#narrative-section" onClick={() => setIsMenuOpen(false)} className="menu-item px-5 py-4 text-primary hover:bg-black/5 transition-colors font-headline text-2xl opacity-0">Our Stories</a>
            </nav>
          </div>
        </div>

        <div
          className={`hidden md:flex items-center transition-all duration-700 ease-in-out ${isScrolled
            ? 'max-w-0 opacity-0 pointer-events-none -translate-x-10 scale-90'
            : 'max-w-[1000px] opacity-100 gap-10'
            }`}
        >
          <a className="text-white font-bold font-serif text-lg tracking-wide border-b-2 border-white pb-1 whitespace-nowrap" href="#hero">Home</a>
          <a className="text-white/80 hover:text-white font-medium font-serif text-lg tracking-wide transition-colors whitespace-nowrap" href="#heritage-section">Destinations</a>
          <a className="text-white/80 hover:text-white font-medium font-serif text-lg tracking-wide transition-colors whitespace-nowrap" href="#cultural-section">Culture</a>
          <a className="text-white/80 hover:text-white font-medium font-serif text-lg tracking-wide transition-colors whitespace-nowrap" href="#narrative-section">Stories</a>
          <a className="text-white/80 hover:text-white font-medium font-serif text-lg tracking-wide transition-colors whitespace-nowrap" href="#culinary-section">Cuisine</a>
        </div>
      </div>



      <main>
        {/* 1. Hero Section */}
        <section id="hero" className="relative h-screen w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/hropage.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
          </div>
          <div className="relative z-10 px-6 md:px-24 w-full max-w-5xl">
            <span className="caveat-brush text-tertiary-fixed-dim text-2xl md:text-3xl mb-4 block animate-pulse">Odisha's Best Kept Secret</span>
            <h1 className="text-on-primary font-headline text-5xl md:text-8xl font-bold leading-tight mb-8">
              The Heart of the <br /><span className="italic">Majestic West</span>
            </h1>
            <div className="flex items-center space-x-6">
              <button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-md transition-all duration-300 font-label font-bold flex items-center group">
                Explore Destinations
                <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Transition Trigger Point */}
        <div className="transition-trigger h-px w-full"></div>

        {/* Cinematic ODISHA Transition */}
        <section className="transition-section fixed inset-0 z-[60] pointer-events-none overflow-hidden opacity-0">
          <div className="transition-bg absolute inset-0 bg-black z-0"></div>

          <div className="absolute inset-0 z-10 overflow-hidden flex flex-col justify-center items-center -rotate-[35deg] scale-150">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="train-row flex gap-16 text-white font-black text-[8vw] whitespace-nowrap select-none uppercase tracking-tighter leading-none py-2">
                ODISHA ODISHA ODISHA ODISHA ODISHA ODISHA ODISHA ODISHA
              </div>
            ))}
          </div>

          {/* Large focal ODISHA from the reference image */}
          <div className="focal-odisha absolute bottom-12 right-12 z-20 text-white font-black text-[12vw] leading-none uppercase tracking-tight select-none">
            ODISHA
          </div>
        </section>

        {/* 2. The Narrative Section */}
        <section id="narrative-section" className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
          {/* Decorative Sunrise Glow */}
          <div className="sunrise-glow absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-orange-500/20 blur-[120px] rounded-full pointer-events-none z-0"></div>

          <div className="max-w-screen-xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
            <div className="md:col-span-12 lg:col-span-7">
              <span className="caveat-brush text-white/40 text-3xl mb-4 block underline underline-offset-8 decoration-white/10">The West's Spirit</span>
              <h2 className="text-white font-headline text-5xl md:text-7xl mb-10 leading-tight tracking-tight">
                Where ancient soul <br /><span className="text-white/60 italic">meets industrial titan.</span>
              </h2>
              <div className="space-y-6 text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl opacity-90">
                <p>
                  Sundargarh is more than a district; it is a living tapestry woven from the deep green of the Chotanagpur Plateau and the steely resolve of industrial progress. Here, the silence of the Khandadhar hills is echoed by the rhythmic hum of India's steel heart.
                </p>
                <p>
                  From the sacred confluence of the Brahmani river to the vibrant tribal rhythms that have echoed for centuries, this land invites you to witness a unique equilibrium—a place where majestic heritage isn't just preserved, it's lived every day.
                </p>
              </div>
            </div>
            <div className="md:col-span-12 lg:col-span-5 relative mt-12 lg:mt-0">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
                <img alt="Tribal Art Heritage" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000" src="/heritage.png" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-slate-900 border border-white/10 p-10 hidden md:block max-w-[280px] rounded-xl shadow-2xl backdrop-blur-sm bg-opacity-90">
                <span className="caveat-brush text-blue-300 text-2xl mb-2 block">The Curated Experience</span>
                <p className="text-xs font-bold uppercase tracking-[0.2em] mt-4 text-white/40 leading-relaxed">Authored by Local Guardians of the Soil</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Destinations Bento Grid */}
        <section id="heritage-section" className="py-24 bg-slate-950 scroll-mt-20">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <span className="text-blue-300 font-bold tracking-widest text-xs uppercase mb-2 block transition-all">
                  {carouselPage === 0 ? "Curation 01" : "Curation 02"}
                </span>
                <h2 className="text-white font-headline text-4xl md:text-5xl transition-all duration-500">
                  {carouselPage === 0 ? "Primeval Landscapes" : "Cultural Heritage"}
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => setCarouselPage(0)} className={`flex items-center justify-center w-12 h-12 rounded-full border border-white/20 transition-all ${carouselPage === 0 ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`}>
                  <span className="material-symbols-outlined select-none" data-icon="arrow_back">arrow_back</span>
                </button>
                <button onClick={() => setCarouselPage(1)} className={`flex items-center justify-center w-12 h-12 rounded-full border border-white/20 transition-all ${carouselPage === 1 ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`}>
                  <span className="material-symbols-outlined select-none" data-icon="arrow_forward">arrow_forward</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-end justify-between gap-4 md:gap-6 w-full">

              {/* Left Box */}
              <div className="w-full md:w-[280px] lg:w-[350px] shrink-0 h-64 md:h-[400px] relative" style={{ perspective: '2000px' }}>
                <div
                  className="w-full h-full relative"
                  style={{ transformStyle: 'preserve-3d', transition: 'transform 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)', transform: carouselPage === 1 ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                >
                  {/* Front: Khandadhar */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] bg-slate-900" style={{ backfaceVisibility: 'hidden' }}>
                    <img alt="Khandadhar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/Khandadhar Falls.png" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-white font-headline text-2xl mb-1 mt-auto leading-tight">Khandadhar Falls</h3>
                      <p className="text-white/70 text-xs line-clamp-2">The highest waterfall in Odisha, plummeting 244 meters.</p>
                    </div>
                  </div>
                  {/* Back: Folk Dance */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] bg-slate-900" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <img alt="Folk Dance" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/folk.jpeg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-white font-headline text-2xl mb-1 mt-auto leading-tight">Folk Rhythm</h3>
                      <p className="text-white/70 text-xs line-clamp-2">Graceful folk dances bringing ancient lore and village energy to life.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Box */}
              <div className="flex-1 w-full h-[350px] md:h-[500px] relative z-10" style={{ perspective: '2000px' }}>
                <div
                  className="w-full h-full relative"
                  style={{ transformStyle: 'preserve-3d', transition: 'transform 0.9s cubic-bezier(0.4, 0.0, 0.2, 1)', transform: carouselPage === 1 ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                >
                  {/* Front: Vedvyas */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_30px_50px_-15px_rgba(0,0,0,0.7)] bg-slate-900" style={{ backfaceVisibility: 'hidden' }}>
                    <img alt="Vedvyas" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/_ (2).jpeg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                      <h3 className="text-white font-headline text-3xl md:text-5xl mb-2 md:mb-4">Jai Jagannath</h3>
                      <p className="text-white/80 text-sm md:text-lg max-w-lg">The Lord of the Universe whose eyes see all, and whose smile brings infinite peace to the world. May your divine light forever guide our path.</p>
                    </div>
                  </div>
                  {/* Back: Jagannath */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_30px_50px_-15px_rgba(0,0,0,0.7)] bg-slate-900" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <img alt="Jagannath Puri" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/jagannath.jpeg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                      <h3 className="text-white font-headline text-3xl md:text-5xl mb-2 md:mb-4">Sri Jagannath Puri</h3>
                      <p className="text-white/80 text-sm md:text-lg max-w-lg">O Lord of the Universe, your infinite grace dispels all shadows and fills every devoted heart with pure, eternal joy. Jai Jagannath!</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Box */}
              <div className="w-full md:w-[280px] lg:w-[350px] shrink-0 h-64 md:h-[400px] relative" style={{ perspective: '2000px' }}>
                <div
                  className="w-full h-full relative"
                  style={{ transformStyle: 'preserve-3d', transition: 'transform 1s cubic-bezier(0.4, 0.0, 0.2, 1)', transform: carouselPage === 1 ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                >
                  {/* Front: Mandira Dam */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] bg-slate-900" style={{ backfaceVisibility: 'hidden' }}>
                    <img alt="Mandira Dam" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/Mandira.png" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-white font-headline text-2xl mb-1 mt-auto leading-tight">Mandira Dam</h3>
                      <p className="text-white/70 text-xs line-clamp-2">A serene reservoir on the Sankh river, reflecting quiet strength.</p>
                    </div>
                  </div>
                  {/* Back: Odissi */}
                  <div className="absolute inset-0 group overflow-hidden rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] bg-slate-900" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <img alt="Odissi Dance" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/odissi.jpeg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-white font-headline text-2xl mb-1 mt-auto leading-tight">Odissi Elegance</h3>
                      <p className="text-white/70 text-xs line-clamp-2">A classical dance of intricate expressions, sculptural poses, and divine origin.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. Cultural Heritage */}
        <section id="cultural-section" className="py-32 bg-slate-950 overflow-hidden relative">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-20">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-12 -left-12 caveat-brush text-white/5 text-9xl select-none">Soul</div>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <img className="rounded-lg shadow-2xl opacity-80 hover:opacity-100 transition-opacity" data-alt="Close up of traditional Dokra brass craft with intricate tribal patterns, warm metallic finish, studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI02evvlwcliYtdh3v6vzEFtMwC1Nq0jyopzfo9uErLQfVwWHi7Z1PH5FdZ0CULPmf_lgQPvQk_vzsNd8iqOAbY34PIMmyRiy97C9jhx9wZbzucNj8oU2tRnBhyCsfCztbj4UNdGOemyRKKMotxKyquplvbNkeg3nVcu7Lhq6bYut8El0uJnTREE7ehQONFrx7kVhvxhyWfuMSJE5ndGA8qg5IaS7d-9-8HaBVPxAg5NrI0pVmNsu17tORjlEHgZlYIvVWzM0_ielQ" />
                <img className="rounded-lg translate-y-12 opacity-80 hover:opacity-100 transition-opacity" data-alt="Action shot of a tribal dance performance, colorful feathers and beaded costumes, blurred motion of drums" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAcDJvucuKzBRvSwd1ZhlDDlanjxU1tPkpZhFLp4fiJ3YqzCnCfJ1Um6RHKRDH00-zjfs2yOeDM0wkzIHdOIsUAmdVOEDzK2c7oYE-mALHw5O4ymMRGEl_LyM_WI4XBpm20kOZV5zcWznFs_7alrnq6-RJ8sQvVILLEEDuSb-oWeYeY5aCX79GCarX5fFi20I5Sftht6zXfLoqMu4uXGxBchkRKIKcZiRtYeb7cgnSIVXjppSnVKVbIUwMc-lDV6LwNMTWKk1YfF1v" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-white font-headline text-5xl mb-8">The Living Pulse</h2>
              <p className="text-slate-300 text-xl leading-relaxed mb-8">
                The heartbeat of Sundargarh resides in the ancient traditions of the Bhuyan, Oram, and Munda tribes. Our culture is a symphony of earth-toned murals, Dokra metal arts, and dances that celebrate the harvest and the heavens.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-4">
                  <span className="material-symbols-outlined text-white/50" data-icon="brush">brush</span>
                  <span className="font-body text-white font-semibold">Dokra Metal Casting — The Lost Wax Legacy</span>
                </li>
                <li className="flex items-start space-x-4">
                  <span className="material-symbols-outlined text-white/50" data-icon="music_note">music_note</span>
                  <span className="font-body text-white font-semibold">Karam Dance — A Rhythm of Devotion</span>
                </li>
                <li className="flex items-start space-x-4">
                  <span className="material-symbols-outlined text-white/50" data-icon="festival">festival</span>
                  <span className="font-body text-white font-semibold">Chhau Festivals — The Warrior's Grace</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. The Culinary — Scroll-driven Image Push */}
        <section id="culinary-section" className="bg-slate-950 relative" style={{ height: '600vh' }}>
          <div className="sticky top-0 h-screen flex overflow-hidden">

            {/* Left Column — 20% Text */}
            <div className="w-[20%] h-full flex flex-col justify-center px-8 lg:px-14 border-r border-white/5 relative z-10">
              <span className="caveat-brush text-white/30 text-2xl mb-6 block">05</span>
              <h2 className="text-white font-headline text-4xl lg:text-6xl leading-none tracking-tight mb-8">The<br />Culinary</h2>
              <div className="w-12 h-[2px] bg-white/20 mb-8"></div>
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed">
                Deeply rooted in the earth, the cuisine of Odisha is a celebration of seasonal, forest-foraged ingredients and ancient techniques passed through generations.
              </p>
            </div>

            {/* Right Column — 80% Image Viewport */}
            <div className="w-[80%] h-full relative overflow-hidden">
              {/* Slide 1 - Pakhala Bhata */}
              <div className="culinary-slide absolute inset-0" style={{ zIndex: 5 }}>
                <img src="/Odisha traditional summer lunch.jpeg" alt="Pakhala Bhata" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10 lg:p-16">
                  <span className="text-white/40 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">01</span>
                  <h3 className="text-white font-headline text-4xl lg:text-5xl">Pakhala Bhata</h3>
                  <p className="text-white/60 mt-3 text-lg max-w-xl">The ultimate coolant; fermented rice served with roasted vegetables — a staple of Odisha's summer soul.</p>
                </div>
              </div>

              {/* Slide 2 - Chenna Poda */}
              <div className="culinary-slide absolute inset-0" style={{ zIndex: 4, transform: 'translateX(100%)' }}>
                <img src="/Chennai Poda , Odisa.jpeg" alt="Chenna Poda" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10 lg:p-16">
                  <span className="text-white/40 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">02</span>
                  <h3 className="text-white font-headline text-4xl lg:text-5xl">Chenna Poda</h3>
                  <p className="text-white/60 mt-3 text-lg max-w-xl">India's first cheesecake — slowly roasted until the sugar caramelizes into burnished gold.</p>
                </div>
              </div>

              {/* Slide 3 - Dahi Bara Aloo Dum */}
              <div className="culinary-slide absolute inset-0" style={{ zIndex: 3, transform: 'translateX(100%)' }}>
                <img src="/_.jpeg" alt="Dahi Bara Aloo Dum" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10 lg:p-16">
                  <span className="text-white/40 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">03</span>
                  <h3 className="text-white font-headline text-4xl lg:text-5xl">Dahi Bara Aloo Dum</h3>
                  <p className="text-white/60 mt-3 text-lg max-w-xl">Lentil fritters soaked in spiced yoghurt, paired with a fiery potato curry — the queen of Odisha street food.</p>
                </div>
              </div>

              {/* Slide 4 - Khaja */}
              <div className="culinary-slide absolute inset-0" style={{ zIndex: 2, transform: 'translateX(100%)' }}>
                <img src="/Khaja Sweets , Puri.jpeg" alt="Khaja" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10 lg:p-16">
                  <span className="text-white/40 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">04</span>
                  <h3 className="text-white font-headline text-4xl lg:text-5xl">Khaja</h3>
                  <p className="text-white/60 mt-3 text-lg max-w-xl">Crispy, layered pastry drenched in sugar syrup — a temple offering turned timeless delicacy.</p>
                </div>
              </div>

              {/* Slide 5 - Heritage Art (Mandala) */}
              <div className="culinary-slide absolute inset-0" style={{ zIndex: 1, transform: 'translateX(100%)' }}>
                <img src="/Mandala - India.jpeg" alt="Rangoli Heritage" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10 lg:p-16">
                  <span className="text-white/40 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">05</span>
                  <h3 className="text-white font-headline text-4xl lg:text-5xl">Heritage Art</h3>
                  <p className="text-white/60 mt-3 text-lg max-w-xl">The sacred art of Mandalas and Rangolis that grinds the soul into the earth of every Odia home.</p>
                </div>
              </div>

            </div>
          </div>
        </section>


      </main>

      {/* Footer — Overlaps the Culinary Section */}
      <footer className="w-full bg-slate-950 pt-32 pb-6 overflow-hidden relative border-t border-white/5 z-50">
        <div className="w-full px-12 relative flex flex-col gap-32">

          {/* Top Footer Section */}
          <div className="grid grid-cols-12 gap-12 items-start">
            {/* Massive Stacked Welcome */}
            <div className="col-span-4">
              <h2 className="text-white font-black text-8xl leading-[0.85] uppercase tracking-tighter select-none">
                WELCOME<br />TO THE<br />SOURCE
              </h2>
            </div>

            {/* Links Grid */}
            <div className="col-span-7 flex justify-between px-12 border-l border-white/10 ml-12">
              <div className="flex flex-col gap-4">
                <span className="font-bold text-white mb-2 uppercase tracking-[0.2em] text-[10px] opacity-40"></span>
                <p className="text-slate-500 text-sm leading-relaxed max-w-[180px]">

                </p>
              </div>

              <div className="flex flex-col gap-4">
                <span className="font-bold text-white mb-2 uppercase tracking-[0.2em] text-[10px] opacity-40">NAVIGATION</span>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#hero">HOME</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#heritage-section">DESTINATIONS</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#cultural-section">GALLERY</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#culinary-section">CUISINE</a>
              </div>

              <div className="flex flex-col gap-4">
                <span className="font-bold text-white mb-2 uppercase tracking-[0.2em] text-[10px] opacity-40">RESOURCES</span>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#">HERITAGE MAP</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#">CURATION GUIDE</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#">PROTOCOLS</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#">ARCHIVES</a>
              </div>

              <div className="flex flex-col gap-4">
                <span className="font-bold text-white mb-2 uppercase tracking-[0.2em] text-[10px] opacity-40">SOCIALS</span>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#">INSTAGRAM</a>
                <a className="text-slate-400 hover:text-white transition-all text-sm uppercase font-bold" href="#"></a>
              </div>
            </div>

            {/* Back to top circle */}
            <div className="col-span-1 flex justify-end">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all group">
                <span className="material-symbols-outlined text-2xl rotate-180" data-icon="arrow_downward">arrow_downward</span>
              </button>
            </div>
          </div>

          {/* Bottom Footer Section — Giant Brand Title */}
          <div className="relative pt-20">
            {/* The Jagannath Spire — Now layered BEHIND the text */}
            <div className="absolute bottom-0 right-32 w-full max-w-sm flex items-center justify-end pointer-events-none z-30 opacity-80">
              <img src="/jagannath.png" alt="Jagannath Temple" className="h-64 md:h-96 lg:h-[42rem] w-auto object-contain translate-y-16" />
            </div>

            {/* ODISHA Heading — Now overlapping the temple */}
            <h2 className="text-white font-black text-[15vw] leading-none uppercase tracking-tighter select-none whitespace-nowrap -mb-6 relative z-40 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              ODISHA
            </h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
