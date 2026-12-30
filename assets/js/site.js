/* Cybersecurity Tabletop and Incident Response Kit - Progressive Enhancement Script
 * All core navigation, reading, and printing work without JavaScript.
 */
(function () {
  "use strict";

  /* Helper: Copy text to clipboard with fallback for local file:// viewing */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("Copy command failed"));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  function flashButtonLabel(btn, copiedText) {
    var original = btn.getAttribute("data-original-label") || btn.textContent;
    btn.setAttribute("data-original-label", original);
    btn.textContent = copiedText;
    btn.classList.add("is-copied");
    if (btn._copyTimer) {
      clearTimeout(btn._copyTimer);
    }
    btn._copyTimer = setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove("is-copied");
    }, 2200);
  }

  /* 1. Print buttons */
  var printButtons = document.querySelectorAll("[data-print]");
  for (var i = 0; i < printButtons.length; i++) {
    printButtons[i].addEventListener("click", function () {
      window.print();
    });
  }

  /* 2. Copy full template plain text buttons */
  var templateCopyButtons = document.querySelectorAll("[data-copy-template]");
  for (var t = 0; t < templateCopyButtons.length; t++) {
    templateCopyButtons[t].addEventListener("click", function (event) {
      var btn = event.currentTarget;
      var bar = btn.closest(".download-bar");
      var tpl = bar ? bar.querySelector("template[data-template-plain-text]") : null;
      var text = "";
      if (tpl) {
        text = tpl.content ? tpl.content.textContent : tpl.textContent;
      } else {
        var content = document.querySelector(".doc-content");
        text = content ? content.innerText : "";
      }
      text = (text || "").trim();
      if (!text) return;
      copyTextToClipboard(text).then(function () {
        flashButtonLabel(btn, "Copied!");
      });
    });
  }

  /* 3. Copy prompt buttons on AI guide code blocks */
  var promptCopyButtons = document.querySelectorAll("[data-copy-prompt]");
  for (var p = 0; p < promptCopyButtons.length; p++) {
    promptCopyButtons[p].addEventListener("click", function (event) {
      var btn = event.currentTarget;
      var block = btn.closest(".prompt-block");
      var codeEl = block ? block.querySelector("pre code") : null;
      var text = codeEl ? codeEl.textContent : "";
      text = (text || "").trim();
      if (!text) return;
      copyTextToClipboard(text).then(function () {
        flashButtonLabel(btn, "Copied!");
      });
    });
  }

  /* 4. Close mobile navigation <details> when a link inside it is clicked */
  var mobileNav = document.querySelector(".mobile-nav-details");
  if (mobileNav) {
    mobileNav.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("a")) {
        mobileNav.removeAttribute("open");
      }
    });
  }

  /* 5. Highlight active heading in the on-page table of contents */
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll(".page-toc-link[href^='#']")
  );
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    var headingMap = [];
    for (var j = 0; j < tocLinks.length; j++) {
      var id = tocLinks[j].getAttribute("href").slice(1);
      var heading = document.getElementById(id);
      if (heading) {
        headingMap.push({ heading: heading, link: tocLinks[j] });
      }
    }

    if (headingMap.length > 0) {
      var setActive = function (activeLink) {
        for (var k = 0; k < tocLinks.length; k++) {
          if (tocLinks[k] === activeLink) {
            tocLinks[k].classList.add("is-active");
          } else {
            tocLinks[k].classList.remove("is-active");
          }
        }
      };

      var observer = new IntersectionObserver(
        function (entries) {
          for (var e = 0; e < entries.length; e++) {
            if (entries[e].isIntersecting) {
              for (var m = 0; m < headingMap.length; m++) {
                if (headingMap[m].heading === entries[e].target) {
                  setActive(headingMap[m].link);
                  break;
                }
              }
            }
          }
        },
        {
          rootMargin: "-80px 0px -70% 0px",
          threshold: 0
        }
      );

      for (var n = 0; n < headingMap.length; n++) {
        observer.observe(headingMap[n].heading);
      }
    }
  }
})();
