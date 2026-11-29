/* Malik's Residency — guest review composer
   Drafts are starter text. The guest edits and posts their own words. */
(function () {
  "use strict";

  var LIB = window.REVIEW_LIBRARY;
  if (!LIB) return;
  var TOPICS = Object.keys(LIB);
  var MAX_RECENT = 14;

  var state = {
    selected: ["All"],
    length: "Medium",
    recent: [],
    dirty: false
  };

  function $(id) { return document.getElementById(id); }

  var el = {
    categories: $("categories"),
    topicNote: $("topicNote"),
    lengths: $("lengths"),
    review: $("review"),
    charCount: $("charCount"),
    copy: $("copy"),
    google: $("google"),
    generate: $("generate"),
    toast: $("toast")
  };

  var toastTimer;
  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove("show");
    }, 2600);
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function updateTopicNote() {
    el.topicNote.textContent = state.selected.indexOf("All") > -1
      ? "All topics"
      : state.selected.length + (state.selected.length === 1 ? " topic" : " topics");
  }

  function renderTopics() {
    el.categories.innerHTML = "";
    ["All"].concat(TOPICS).forEach(function (name) {
      var b = document.createElement("button");
      var on = state.selected.indexOf(name) > -1;
      b.type = "button";
      b.className = "chip";
      b.textContent = name;
      b.setAttribute("aria-pressed", String(on));
      b.addEventListener("click", function () {
        if (name === "All") {
          state.selected = ["All"];
        } else {
          var next = state.selected.filter(function (x) { return x !== "All"; });
          var i = next.indexOf(name);
          if (i > -1) next.splice(i, 1); else next.push(name);
          state.selected = next.length ? next : ["All"];
        }
        renderTopics();
        updateTopicNote();
        var active = Array.prototype.find.call(el.categories.children, function (b) {
          return b.textContent === name;
        });
        if (active && active.scrollIntoView) {
          active.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
        if (state.dirty) {
          toast("Topics updated — tap New draft to rewrite.");
        } else {
          generate(false);
        }
      });
      el.categories.appendChild(b);
    });
  }

  function setLength(button) {
    state.length = button.dataset.length;
    Array.prototype.forEach.call(el.lengths.querySelectorAll("[data-length]"), function (b) {
      b.setAttribute("aria-pressed", String(b === button));
    });
    if (state.dirty) {
      toast("Length set — tap New draft to rewrite.");
    } else {
      generate(false);
    }
  }

  function compose() {
    var keys = state.selected.indexOf("All") > -1 ? TOPICS.slice() : state.selected.slice();
    var chosen = [];

    if (state.selected.indexOf("All") > -1) {
      var count = state.length === "Short" ? 1 : state.length === "Medium" ? 2 : 3;
      var pool = keys.slice();
      while (chosen.length < count && pool.length) {
        var k = pick(pool);
        chosen.push(k);
        pool = pool.filter(function (x) { return x !== k; });
      }
    } else {
      chosen = keys;
    }

    function build() {
      return chosen.map(function (k) {
        return pick(LIB[k][state.length]);
      }).join(" ");
    }

    var text = build();
    for (var i = 0; i < 5 && state.recent.indexOf(text) > -1; i++) text = build();
    state.recent.unshift(text);
    state.recent = state.recent.slice(0, MAX_RECENT);
    return text;
  }

  function updateCount() {
    var value = el.review.value.trim();
    var words = value ? value.split(/\s+/).length : 0;
    el.charCount.textContent = words + (words === 1 ? " word" : " words");
  }

  function autosize() {
    el.review.style.height = "auto";
    el.review.style.height = Math.min(el.review.scrollHeight, 340) + "px";
  }

  function spin(button) {
    if (!button) return;
    button.classList.remove("is-spinning");
    void button.offsetWidth;
    button.classList.add("is-spinning");
    setTimeout(function () { button.classList.remove("is-spinning"); }, 520);
  }

  function generate(announce) {
    el.review.value = compose();
    el.review.style.height = "";
    autosize();
    state.dirty = false;
    updateCount();
    if (announce !== false) {
      spin(el.generate);
      toast("Fresh draft. Make it sound like you.");
    }
  }

  function legacyCopy(text) {
    try {
      var helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.cssText = "position:fixed;top:0;left:-9999px";
      document.body.appendChild(helper);
      helper.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(helper);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  var celebrateTimer;
  function celebrateCopied() {
    el.copy.querySelector("span").textContent = "Copied";
    el.copy.querySelector("use").setAttribute("href", "#i-check");
    clearTimeout(celebrateTimer);
    celebrateTimer = setTimeout(function () {
      el.copy.querySelector("span").textContent = "Copy review";
      el.copy.querySelector("use").setAttribute("href", "#i-copy");
    }, 2000);
  }

  function requestCopy() {
    var text = el.review.value.trim();
    if (!text) {
      toast("Tap New draft to start.");
      el.review.focus();
      return;
    }
    copyText(text).then(function (ok) {
      if (ok) {
        celebrateCopied();
        toast("Copied. Paste it into your Google review.");
      } else {
        el.review.focus();
        el.review.select();
        toast("Select the draft and copy it manually.");
      }
    });
  }

  function beforeGoogle(event) {
    var text = el.review.value.trim();
    if (!text) {
      event.preventDefault();
      toast("Tap New draft to start.");
      el.review.focus();
      return;
    }
    // Copy in the same gesture so the guest can paste straight into Google.
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    toast("Draft copied — paste it in the Google review box.");
  }

  renderTopics();
  updateTopicNote();
  generate(false);

  // Re-measure once webfonts land or the window is resized, so the draft never clips.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(autosize);
  }
  window.addEventListener("resize", autosize);

  el.lengths.addEventListener("click", function (event) {
    var button = event.target.closest("[data-length]");
    if (button) setLength(button);
  });

  el.generate.addEventListener("click", function () { generate(true); });

  el.review.addEventListener("input", function () {
    state.dirty = true;
    updateCount();
    autosize();
  });

  $("clear").addEventListener("click", function () {
    el.review.value = "";
    el.review.style.height = "";
    state.dirty = false;
    updateCount();
    el.review.focus();
  });

  el.copy.addEventListener("click", requestCopy);
  el.google.addEventListener("click", beforeGoogle);

  $("share").addEventListener("click", function () {
    var data = {
      title: "Malik's Residency",
      text: "My PG in Sector 45, Gurugram. Here's the review page.",
      url: location.href
    };
    if (navigator.share) {
      navigator.share(data).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copyText(location.href).then(function (ok) {
          toast(ok ? "Page link copied." : "Use your browser's share option.");
        });
      });
    } else {
      copyText(location.href).then(function (ok) {
        toast(ok ? "Page link copied." : "Copy the link from the address bar.");
      });
    }
  });
})();
