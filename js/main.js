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
  document.querySelectorAll('.upcoming-modern-header').forEach((header) => {
  header.addEventListener('click', () => {
    if (window.innerWidth <= 640) {
      header.closest('.upcoming-modern').classList.toggle('is-open');
    }
  });
});
// Guarantee Bar Auto-Slide (chips clone karein taaki gap-free loop chale)
  const gGrid = document.querySelector(".guarantee-modern-grid");
  if (gGrid && window.innerWidth <= 640 && !gGrid.dataset.cloned) {
    gGrid.innerHTML += gGrid.innerHTML;
    gGrid.dataset.cloned = "true";
  }
// ending point
});
