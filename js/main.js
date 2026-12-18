document.addEventListener('DOMContentLoaded', () => {
// Theme Switcher Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
themeToggle.addEventListener('click', () => {
const sun = themeToggle.querySelector('.fa-sun');
const moon = themeToggle.querySelector('.fa-moon');
sun.classList.toggle('active');
moon.classList.toggle('active');
document.body.classList.toggle('dark-theme');
});
}
// Watch Demo Trigger
const currentTime =0;
const playDemoBtn = document.getElementById('playDemoBtn');
const videoModal = document.getElementById('videoModal');
const closeVideoBtn = document.getElementById('closeVideoBtn');
const demoDemo = document.getElementById('demoVideo');

function openVideoModal() {
    if (videoModal){
        videoModal.classList.add('is-open');
        videoModal.style.display = "flex";
        if(demoDemo){
            demoDemo.currentTime = 0;
            demoDemo.play().catch(error => {
                console.error("Video playback failed:",error);
            });
        }
    }
}

function closeVideo(){
    if(videoModal){
        videoModal.classList.remove('is-open');
        videoModal.style.display = "none";
    }
    if(demoDemo){
        demoDemo.pause();
        demoDemo.currentTime = 0;
    }
}

if(playDemoBtn){
    playDemoBtn.addEventListener('click', openVideoModal);
}

if(closeVideoBtn){
    closeVideoBtn.addEventListener('click', closeVideo);
}
if(videoModal){
    videoModal.addEventListener('click',(event) => {
        if (event.target === videoModal){
            closeVideo();
        }
    });
}

document.addEventListener("keydown",(event) => {
    if(event.key === "Escape" && videoModal && videoModal.style.display === "flex"){
        closeVideo();
    }
});

const floatPlayDemoBtn = document.getElementById('floatPlayDemoBtn');
if(floatPlayDemoBtn){
    floatPlayDemoBtn.addEventListener('click', openVideoModal);
}


// Scroll to Top
const scrollToTopBtn = document.getElementById('scrollToTop');
if (scrollToTopBtn) {
scrollToTopBtn.addEventListener('click', () => {
window.scrollTo({
top: 0,
behavior: 'smooth'
});
});
}
// Scroll to Bottom
const scrollToBottomBtn = document.getElementById('scrollToBottom');
if (scrollToBottomBtn) {
scrollToBottomBtn.addEventListener('click', () => {
window.scrollTo({
top: document.body.scrollHeight,
behavior: 'smooth'
});
});
}
// Scroll Down Incremental
const scrollDownBtn = document.getElementById('scrollDownBtn');
if (scrollDownBtn) {
scrollDownBtn.addEventListener('click', () => {
window.scrollBy({
top: window.innerHeight / 2,
behavior: 'smooth'
});
});
}

/* ======================================
   RESPONSIVE NAVIGATION MENU
====================================== */

const menuBtn =
    document.getElementById("hamburgerBtn");

const navMenu =
    document.getElementById("navMenu");

const closeBtn =
    document.getElementById("closeMenu");

const overlay =
    document.getElementById("menuOverlay");


const allNavLinks =
    document.querySelectorAll(
        "#desktopNav a, #navMenu a"
    );
    function openMenu() {

    if (!menuBtn || !navMenu || !overlay) {
        return;
    }

    navMenu.classList.add("active");

    overlay.classList.add("active");

    menuBtn.classList.add("active");

    menuBtn.setAttribute(
        "aria-expanded",
        "true"
    );

    document.body.classList.add(
        "drawer-open"
    );


    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.replace(
            "fa-bars",
            "fa-xmark"
        );

    }
}
function closeMenu() {

    if (!menuBtn || !navMenu || !overlay) {
        return;
    }

    navMenu.classList.remove("active");

    overlay.classList.remove("active");

    menuBtn.classList.remove("active");

    menuBtn.setAttribute(
        "aria-expanded",
        "false"
    );

    document.body.classList.remove(
        "drawer-open"
    );


    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.replace(
            "fa-xmark",
            "fa-bars"
        );

    }
}
if (menuBtn) {

    menuBtn.addEventListener(
        "click",
        () => {

            if (
                navMenu.classList.contains(
                    "active"
                )
            ) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );

}
if (closeBtn) {

    closeBtn.addEventListener(
        "click",
        closeMenu
    );

}


if (overlay) {

    overlay.addEventListener(
        "click",
        closeMenu
    );

}
document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    }
);
allNavLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const id =
                link.getAttribute("href");


            if (
                !id ||
                !id.startsWith("#")
            ) {

                return;

            }


            const section =
                document.querySelector(id);


            if (section) {

                event.preventDefault();

                section.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }


            // Remove active from all links
            allNavLinks.forEach(
                (item) => {

                    item.classList.remove(
                        "active"
                    );

                }
            );


            // Make corresponding
            // desktop + drawer links active
            document
                .querySelectorAll(
                    `a[href="${id}"]`
                )
                .forEach(
                    (item) => {

                        item.classList.add(
                            "active"
                        );

                    }
                );


            // Close drawer
            if (
                link.closest("#navMenu")
            ) {

                closeMenu();

            }

        }
    );

});
const sections =
    document.querySelectorAll(
        "main[id], section[id]"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(
            (section) => {

                if (
                    window.scrollY >=
                    section.offsetTop - 120
                ) {

                    current =
                        section.id;

                }

            }
        );


        if (!current) {
            return;
        }


        allNavLinks.forEach(
            (link) => {

                link.classList.toggle(

                    "active",

                    link.getAttribute(
                        "href"
                    ) === `#${current}`

                );

            }
        );

    }
);
const header =
    document.querySelector("header");


window.addEventListener(
    "scroll",
    () => {

        if (header) {

            header.classList.toggle(
                "header-shadow",
                window.scrollY > 30
            );

        }

    }
);

/* ======================================
   CERTIFICATE / DOCUMENT VIEWER MODAL
====================================== */
// key features sections 

// 4 steps booking step 
const bookingSteps = [
  {
    stepNumber: '01',
    icon: 'fa-solid fa-magnifying-glass',
    title: 'Search Salon',
    desc: 'Search for the best salons near you based on your location.',
    image: './img/step1.png'
  },
  {
    stepNumber: '02',
    icon: 'fa-solid fa-scissors',
    title: 'Choose Service',
    desc: 'Choose your desired service from the wide range of services.',
    image: './img/step2.png'
  },
  {
    stepNumber: '03',
    icon: 'fa-regular fa-calendar-check',
    title: 'Select Date & Time',
    desc: 'Pick the date and time that suits you best.',
    image: './img/step3.png'
  },
  {
    stepNumber: '04',
    icon: 'fa-solid fa-check',
    title: 'Confirm Booking',
    desc: "Confirm your booking and relax! We'll take care of the rest.",
    image: './img/step4.png'
  }
];

const stepsGrid = document.getElementById('stepsGrid');
const stepNodes = document.querySelectorAll('.step-node');
const stepperLineFill = document.getElementById('stepperLineFill');
const mobileDotsWrap = document.getElementById('mobileDots');

const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeStep = 0;
let lightboxIndex = 0;
let autoTimer = null;
let scrollSyncTimer = null;
let isPaused = false;
let isProgrammaticScroll = false;
const AUTO_INTERVAL = 2600;

function isCompactViewport() {
  return window.innerWidth <= 1024;
}

function renderCards() {
  stepsGrid.innerHTML = '';
  mobileDotsWrap.innerHTML = '';

  bookingSteps.forEach((step, index) => {
    const card = document.createElement('div');
    card.className = 'step-card';
    card.dataset.step = index;

    card.innerHTML = `
      <div class="step-icon-bubble">
        <i class="${step.icon}"></i>
      </div>
      <h3>${step.title}</h3>
      <p>${step.desc}</p>
      <div class="screenshot-frame" title="Click to zoom screenshot">
        <img src="${step.image}" alt="${step.title}" loading="lazy" />
        <span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
      </div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      const frame = card.querySelector('.screenshot-frame');
      frame.innerHTML = `
        <div class="img-fallback">
          <i class="fa-regular fa-image"></i>
          <span>Add ${step.image}</span>
        </div>
      `;
    });

    card.addEventListener('click', () => {
      setActiveStep(index, isCompactViewport());
      restartAuto();
    });

    const frame = card.querySelector('.screenshot-frame');
    frame.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(index);
    });

    card.addEventListener('mouseenter', () => {
      isPaused = true;
    });
    card.addEventListener('mouseleave', () => {
      isPaused = false;
    });

    stepsGrid.appendChild(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'm-dot';
    dot.setAttribute('aria-label', `Go to Step ${step.stepNumber}`);
    dot.addEventListener('click', () => {
      setActiveStep(index, true);
      restartAuto();
    });
    mobileDotsWrap.appendChild(dot);
  });
}

function centerCardInTrack(card) {
  if (!card || !isCompactViewport()) return;

  const targetLeft =
    card.offsetLeft - (stepsGrid.clientWidth - card.clientWidth) / 2;

  isProgrammaticScroll = true;
  stepsGrid.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: 'smooth'
  });

  clearTimeout(scrollSyncTimer);
  scrollSyncTimer = setTimeout(() => {
    isProgrammaticScroll = false;
  }, 550);
}

function setActiveStep(index, shouldCenter = false) {
  activeStep = index;

  stepNodes.forEach((node, idx) => {
    node.classList.toggle('active', idx === activeStep);
    node.classList.toggle('completed', idx < activeStep);
  });
  stepperLineFill.style.width = `${activeStep * 25}%`;

  mobileDotsWrap.querySelectorAll('.m-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === activeStep);
  });

  const cards = stepsGrid.querySelectorAll('.step-card');
  cards.forEach((card, idx) => {
    card.classList.toggle('active', idx === activeStep);
    card.classList.toggle('completed', idx < activeStep);
  });

  if (shouldCenter) {
    centerCardInTrack(cards[activeStep]);
  }
}

// Calm manual swipe sync (prevents fast multi-step skipping)
stepsGrid.addEventListener(
  'scroll',
  () => {
    if (!isCompactViewport() || isProgrammaticScroll) return;

    clearTimeout(scrollSyncTimer);
    scrollSyncTimer = setTimeout(() => {
      const cards = [...stepsGrid.querySelectorAll('.step-card')];
      const trackCenter = stepsGrid.scrollLeft + stepsGrid.clientWidth / 2;

      let closestIdx = activeStep;
      let minDist = Infinity;

      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(trackCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx !== activeStep) {
        setActiveStep(closestIdx, false);
        restartAuto();
      }
    }, 140);
  },
  { passive: true }
);

function startAuto() {
  stopAuto();
  autoTimer = setInterval(() => {
    if (!isPaused && !lightboxOverlay.classList.contains('open')) {
      const next = (activeStep + 1) % bookingSteps.length;
      setActiveStep(next, isCompactViewport());
    }
  }, AUTO_INTERVAL);
}

function stopAuto() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }
}

function restartAuto() {
  startAuto();
}

stepNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const idx = Number(node.dataset.step);
    setActiveStep(idx, isCompactViewport());
    restartAuto();
  });
});

// Lightbox
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  lightboxOverlay.classList.add('open');
  lightboxOverlay.setAttribute('aria-hidden', 'false');
}

function updateLightbox() {
  const step = bookingSteps[lightboxIndex];
  lightboxImg.src = step.image;
  lightboxImg.alt = step.title;
  lightboxCaption.textContent = `Step ${step.stepNumber}: ${step.title}`;
}

function closeLightbox() {
  lightboxOverlay.classList.remove('open');
  lightboxOverlay.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + bookingSteps.length) % bookingSteps.length;
  updateLightbox();
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % bookingSteps.length;
  updateLightbox();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', (e) => {
  if (e.target === lightboxOverlay) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightboxOverlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') {
    lightboxIndex = (lightboxIndex + 1) % bookingSteps.length;
    updateLightbox();
  }
  if (e.key === 'ArrowLeft') {
    lightboxIndex = (lightboxIndex - 1 + bookingSteps.length) % bookingSteps.length;
    updateLightbox();
  }
});

// Keep active card centered when resizing tablet/mobile viewport
window.addEventListener('resize', () => {
  if (isCompactViewport()) {
    const cards = stepsGrid.querySelectorAll('.step-card');
    centerCardInTrack(cards[activeStep]);
  } else {
    stepsGrid.scrollTo({ left: 0, behavior: 'auto' });
  }
});

// Tab Visibility API
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAuto();
  else startAuto();
});

renderCards();
setActiveStep(0, false);
startAuto();
// 4 steps booking end

// Coupon Code Copy-to-Clipboard Logic
document.querySelectorAll(".coupon-copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const box = btn.closest(".coupon-box");
    const codeEl = box.querySelector(".coupon-code");
    const code = codeEl.textContent.trim();

    const showCopied = () => {
      const originalHTML = btn.innerHTML;
      btn.classList.add("is-copied");
      btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Copied!</span>';

      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.innerHTML = originalHTML;
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(showCopied).catch(showCopied);
    } else {
      const temp = document.createElement("textarea");
      temp.value = code;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showCopied();
    }
  });
});



// Monthly & Yearly Pricing Dynamic Toggle Logic
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const starterPrice = document.getElementById("starterPrice");
const proPrice = document.getElementById("proPrice");
const premPrice = document.getElementById("premPrice");
const benefitLines = document.querySelectorAll(".card-benefit-line");

const couponBoxes = document.querySelectorAll(".coupon-box");

if (monthlyBtn && yearlyBtn) {
  monthlyBtn.addEventListener("click", () => {
    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

    starterPrice.textContent = "99";
    proPrice.textContent = "149";
    premPrice.textContent = "199";

    benefitLines.forEach((line) => {
      line.textContent = line.dataset.monthly;
    });
  });

  yearlyBtn.addEventListener("click", () => {
    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

    starterPrice.textContent = "79";
    proPrice.textContent = "119";
    premPrice.textContent = "159";

    benefitLines.forEach((line) => {
      line.textContent = line.dataset.yearly;
    });
  });

  document.getElementById("monthlyBtn")?.addEventListener("click", () => {
  couponBoxes.forEach((box) => {
    box.querySelector(".coupon-text").textContent = box.dataset.monthlyLabel;
    box.querySelector(".coupon-code").textContent = box.dataset.monthlyCode;
  });
});

document.getElementById("yearlyBtn")?.addEventListener("click", () => {
  couponBoxes.forEach((box) => {
    box.querySelector(".coupon-text").textContent = box.dataset.yearlyLabel;
    box.querySelector(".coupon-code").textContent = box.dataset.yearlyCode;
  });
});
}
 // for upcoming features 
document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth <= 640) {
    document
      .querySelectorAll(".guarantee-modern-grid, .upcoming-modern-grid")
      .forEach((grid) => {
        if (!grid.dataset.cloned) {
          grid.innerHTML += grid.innerHTML;
          grid.dataset.cloned = "true";
        }
      });
  }
});
//key features
// key features sections
(() => {
  const kfTrack = document.getElementById('carouselTrack');
  const kfStage = document.getElementById('carouselStage');
  const kfDotsWrap = document.getElementById('paginationDots');
  const kfPrevBtn = document.getElementById('prevBtn');
  const kfNextBtn = document.getElementById('nextBtn');

  if (!kfTrack || !kfStage || !kfDotsWrap) return;

  const kfFeatures = [
  {
    icon: 'fa-solid fa-users-gear',
    title: 'Dual User Platform',
    desc: 'Customers and barbers can access the same platform with separate dashboards.'
  },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Quick OTP Login',
    desc: 'Secure login using your mobile number and one-time password.'
  },
  {
    icon: 'fa-solid fa-location-dot',
    title: 'Nearby Salons',
    desc: 'Find nearby salons with location, rating, and directions.'
  },
  {
    icon: 'fa-solid fa-scissors',
    title: 'Choose Barber & Services',
    desc: 'Choose your favorite barber, explore salon services, and view pricing in one place.'
  },
  {
    icon: 'fa-solid fa-calendar-check',
    title: 'Flexible Time Slots',
    desc: 'Choose your preferred date and time slot based on real-time barber availability.'
  },
  {
    icon: 'fa-solid fa-bell',
    title: 'Booking Notifications',
    desc: 'Receive instant notifications for bookings, reminders, cancellations, and any updates.'
  },
  {
    icon: 'fa-solid fa-star-half-stroke',
    title: 'Reviews & Feedback',
    desc: 'View your booking history and rate your salon experience with reviews and feedback.'
  },
  {
    icon: 'fa-solid fa-tags',
    title: 'Exclusive Offers',
    desc: 'Enjoy exciting discounts, cashback offers, and special deals on salon bookings.'
  },
  {
    icon: 'fa-solid fa-headset',
    title: '24x7 Support',
    desc: 'Our support team is available 24x7 to assist customers and barbers with any technical issues.'
  }
];

  const kfTotal = kfFeatures.length;
  const KF_AUTO_DELAY = 2600;
  const KF_SLIDE_DURATION = 650;

  let kfCurrentPos = kfTotal + 2;
  let kfIsTransitioning = false;
  let kfTimer = null;
  let kfFallbackTimer = null;
  let kfTouchStartX = 0;

  const kfRealIndex = (pos) => ((pos % kfTotal) + kfTotal) % kfTotal;

  function kfBuildCards() {
    kfTrack.innerHTML = '';
    const loopList = [...kfFeatures, ...kfFeatures, ...kfFeatures];

    loopList.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'feature-card';
      card.dataset.pos = idx;
      card.innerHTML = `
        <div class="icon-bubble"><i class="${item.icon}"></i></div>
        <h3>${item.title}</h3>
        <div class="card-bar"></div>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => {
        if (kfIsTransitioning || idx === kfCurrentPos) return;
        kfIsTransitioning = true;
        kfCurrentPos = idx;
        kfRender(true);
        kfScheduleFallback();
        kfRestartAuto();
      });
      kfTrack.appendChild(card);
    });
  }

  function kfBuildDots() {
    kfDotsWrap.innerHTML = '';
    for (let i = 0; i < kfTotal; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'p-dot';
      dot.setAttribute('aria-label', `Feature ${i + 1}`);
      dot.innerHTML = '<span class="p-dot-progress"></span>';
      dot.addEventListener('click', () => {
        if (kfIsTransitioning) return;
        kfIsTransitioning = true;
        kfCurrentPos = kfTotal + i;
        kfRender(true);
        kfScheduleFallback();
        kfRestartAuto();
      });
      kfDotsWrap.appendChild(dot);
    }
  }

  function kfUpdateDots(animateProgress = true) {
    const realIdx = kfRealIndex(kfCurrentPos);
    kfDotsWrap.querySelectorAll('.p-dot').forEach((dot, idx) => {
      const isActive = idx === realIdx;
      dot.classList.remove('active');
      const bar = dot.querySelector('.p-dot-progress');
      if (bar) bar.style.animation = 'none';

      if (isActive) {
        void dot.offsetWidth;
        dot.classList.add('active');
        if (bar) {
          bar.style.animation = animateProgress ? `dotFill ${KF_AUTO_DELAY}ms linear forwards` : 'none';
        }
      }
    });
  }

  function kfRender(animate = true) {
    const cards = kfTrack.querySelectorAll('.feature-card');
    cards.forEach((card, idx) => card.classList.toggle('is-center', idx === kfCurrentPos));
    kfUpdateDots(animate);

    kfTrack.style.transition = animate
      ? `transform ${KF_SLIDE_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : 'none';

    const target = cards[kfCurrentPos];
    if (!target) return;

    const translateX = kfStage.clientWidth / 2 - (target.offsetLeft + target.offsetWidth / 2);
    kfTrack.style.transform = `translateX(${translateX}px)`;
  }

  function kfFinishTransition() {
    if (kfFallbackTimer) {
      clearTimeout(kfFallbackTimer);
      kfFallbackTimer = null;
    }
    kfIsTransitioning = false;

    if (kfCurrentPos >= kfTotal * 2) {
      kfCurrentPos -= kfTotal;
      kfRender(false);
    } else if (kfCurrentPos < kfTotal) {
      kfCurrentPos += kfTotal;
      kfRender(false);
    }
  }

  function kfScheduleFallback() {
    if (kfFallbackTimer) clearTimeout(kfFallbackTimer);
    kfFallbackTimer = setTimeout(kfFinishTransition, KF_SLIDE_DURATION + 120);
  }

  function kfNext() {
    if (kfIsTransitioning) return;
    kfIsTransitioning = true;
    kfCurrentPos += 1;
    kfRender(true);
    kfScheduleFallback();
  }

  function kfPrev() {
    if (kfIsTransitioning) return;
    kfIsTransitioning = true;
    kfCurrentPos -= 1;
    kfRender(true);
    kfScheduleFallback();
  }

  function kfStopAuto() {
    if (kfTimer) {
      clearInterval(kfTimer);
      kfTimer = null;
    }
  }

  function kfStartAuto() {
    kfStopAuto();
    kfTimer = setInterval(kfNext, KF_AUTO_DELAY);
  }

  function kfRestartAuto() {
    kfStartAuto();
  }

  kfTrack.addEventListener('transitionend', (e) => {
    if (e.target === kfTrack && e.propertyName === 'transform') kfFinishTransition();
  });

  kfNextBtn?.addEventListener('click', () => { kfNext(); kfRestartAuto(); });
  kfPrevBtn?.addEventListener('click', () => { kfPrev(); kfRestartAuto(); });

  kfStage.addEventListener('mouseenter', kfStopAuto);
  kfStage.addEventListener('mouseleave', kfStartAuto);

  kfStage.addEventListener('touchstart', (e) => {
    kfTouchStartX = e.changedTouches[0].screenX;
    kfStopAuto();
  }, { passive: true });

  kfStage.addEventListener('touchend', (e) => {
    const diff = kfTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) diff > 0 ? kfNext() : kfPrev();
    kfStartAuto();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    const modalOpen = document.getElementById('lightboxOverlay')?.classList.contains('open')
      || document.getElementById('videoModal')?.style.display === 'flex';
    if (modalOpen) return;
    if (e.key === 'ArrowRight') { kfNext(); kfRestartAuto(); }
    if (e.key === 'ArrowLeft') { kfPrev(); kfRestartAuto(); }
  });

  document.addEventListener('visibilitychange', () => {
    document.hidden ? kfStopAuto() : kfStartAuto();
  });

  window.addEventListener('resize', () => kfRender(false));

  kfBuildCards();
  kfBuildDots();
  kfRender(false);
  kfStartAuto();
})();
// ending point
});
