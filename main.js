/* =====================================================================
   WINGFLOW — SITE BEHAVIOR (JavaScript)
   ---------------------------------------------------------------------
   This file adds interactivity on top of the HTML/CSS. It's split
   into 4 separate, independent features — you can edit or remove any
   one of them without affecting the others:
     1. Smooth-scrolling for in-page links (nav, footer, buttons)
     2. The "Watch a 60s Demo" popup (modal) window
     3. Flipping the +/− sign on FAQ questions when opened/closed
     4. Fading/sliding cards into view as you scroll down the page
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. SMOOTH SCROLL FOR IN-PAGE LINKS
   ---------------------------------------------------------------------
   Finds every link on the page whose href starts with "#" (meaning it
   points to a section id on this same page, like href="#pricing") and
   makes clicking it glide smoothly down to that section instead of
   jumping there instantly.
   ------------------------------------------------------------------ */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var target = document.querySelector(link.getAttribute('href'))
    if (!target) return // the href points to an id that doesn't exist on the page — do nothing
    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  })
})

/* ---------------------------------------------------------------------
   2. "WATCH A 60S DEMO" POPUP (MODAL)
   ---------------------------------------------------------------------
   There are two "Watch a 60s Demo" buttons on the page (one in the
   hero, one near the bottom) — both share the class ".demo-button",
   and clicking either one opens the same popup window. openModal()
   and closeModal() just add/remove a CSS class ("is-open") that
   controls whether the popup is visible (see ".modal" in style.css).
   ------------------------------------------------------------------ */
var modal = document.querySelector('.modal')

function openModal() {
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
}

function closeModal() {
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
}

document.querySelectorAll('.demo-button').forEach(function (button) {
  button.addEventListener('click', openModal)
})

document.querySelector('.modal-close').addEventListener('click', closeModal)
document.querySelector('.modal-dismiss').addEventListener('click', closeModal)

// Clicking the dark overlay (anywhere outside the modal panel) closes it
modal.addEventListener('click', function (event) {
  if (event.target === modal) closeModal()
})

// Pressing Escape closes the modal if it's currently open
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal()
})

/* ---------------------------------------------------------------------
   3. FAQ +/− INDICATOR
   ---------------------------------------------------------------------
   Each FAQ question is a native HTML <details>/<summary> element,
   which already opens and closes on click all by itself — no code
   needed for that part. This just listens for that open/close
   ("toggle") event and swaps the "+" symbol to "−" (or back) inside
   the summary, so the sign always matches whether it's open.
   ------------------------------------------------------------------ */
var faqDetails = document.querySelectorAll('.faq-list details')
faqDetails.forEach(function (detail) {
  detail.addEventListener('toggle', function () {
    var summary = detail.querySelector('summary span')
    if (summary) summary.textContent = detail.open ? '−' : '+'
  })
})

/* ---------------------------------------------------------------------
   4. SCROLL-TRIGGERED REVEAL ANIMATION
   ---------------------------------------------------------------------
   Picks out every card-like element listed below. Each one starts
   hidden and slightly shifted down (the ".reveal" class in style.css
   does that), then fades and slides into place the moment it first
   scrolls into view. We use "IntersectionObserver" (a built-in
   browser tool) instead of checking scroll position by hand — it's
   more efficient, since the browser only tells us when something
   actually comes into view instead of us checking on every pixel of
   scrolling.
   ------------------------------------------------------------------ */
var revealTargets = document.querySelectorAll(
  '.feature-card, .interface-card, .system-card, .step-card, .compare-card, .dashboard-window, .price-card, .fit-card, .faq-list details'
)
revealTargets.forEach(function (el) { el.classList.add('reveal') })

var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target) // only animate once per element
      }
    })
  },
  { threshold: 0.15 } // fire once 15% of the element is visible
)
revealTargets.forEach(function (el) { observer.observe(el) })






const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector(".contact-submit");

    const formData = new FormData(contactForm);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    submitButton.disabled = true;
    submitButton.innerHTML = "Sending...";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      submitButton.innerHTML = "Message Sent ✓";

      contactForm.reset();

      setTimeout(() => {
        submitButton.innerHTML =
          'Send Message <span aria-hidden="true">→</span>';

        submitButton.disabled = false;
      }, 3000);

    } catch (error) {
      console.error(error);

      submitButton.innerHTML = "Try Again";

      submitButton.disabled = false;

      alert(
        "We couldn't send your message right now. Please try again."
      );
    }
  });
}
