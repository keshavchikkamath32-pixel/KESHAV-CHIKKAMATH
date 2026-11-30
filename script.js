// Keshav Chikkamath portfolio interactions.
// Individual Instagram reel destinations are maintained directly in creativity.html.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const menu = document.querySelector(".menu-toggle");
  if (menu) menu.addEventListener("click", () => {
    const nav = document.querySelector(".site-header nav");
    const open = nav.classList.toggle("nav-open");
    menu.setAttribute("aria-expanded", String(open));
  });

  // Custom cursor on pointer devices.
  const cursor = document.querySelector(".cursor-dot");
  if (cursor && matchMedia("(pointer:fine)").matches) {
    document.addEventListener("mousemove", e => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    document.querySelectorAll("a,button").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("cursor-hover"));
    });
  }

  // Tiny interaction sound, generated locally. No background music or external audio.
  let audioContext;
  function clickSound() {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(520, audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(760, audioContext.currentTime + 0.075);
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.055, audioContext.currentTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.11);
      osc.connect(gain); gain.connect(audioContext.destination);
      osc.start(); osc.stop(audioContext.currentTime + 0.12);
    } catch (_) { /* Sound is an enhancement; navigation still works. */ }
  }
  document.querySelectorAll("[data-sound]").forEach(el => el.addEventListener("click", clickSound));

  // Homepage object hotspots.
  document.querySelectorAll(".hotspot[data-href]").forEach(el => {
    el.addEventListener("click", () => { clickSound(); window.location.href = el.dataset.href; });
  });



  // Show the creativity label only while the pointer is physically over
  // the head hotspot. Clear it on exit and after touch interactions.
  const headHotspot = document.querySelector(".video-hero .brain-hotspot");
  if (headHotspot) {
    const showHeadLabel = event => {
      if (event.pointerType !== "touch") headHotspot.classList.add("pointer-inside-head");
    };
    const label = headHotspot.querySelector(".hotspot-label");
    const hideHeadLabel = () => headHotspot.classList.remove("pointer-inside-head");
    headHotspot.addEventListener("pointerenter", showHeadLabel);
    headHotspot.addEventListener("pointerleave", event => {
      // The dialogue sits just outside the hotspot rectangle. Keep it open
      // when the pointer is moving onto that visible, clickable child.
      if (label && (event.relatedTarget === label || label.contains(event.relatedTarget))) return;
      hideHeadLabel();
    });
    headHotspot.addEventListener("pointerup", hideHeadLabel);
    headHotspot.addEventListener("pointercancel", hideHeadLabel);
    document.addEventListener("pointerdown", event => {
      if (!headHotspot.contains(event.target)) hideHeadLabel();
    });
  }

  // Work laptop folders.
  const projects = {
    green: {
      label: "GREEN PEDDLE / CONTENT MARKETING",
      title: "Building a page from zero.",
      body: "Helped build Green Peddle’s Instagram presence from the ground up through content planning, creative concepts, reels, carousel posts and sustainability-focused messaging. The work introduced the marketplace’s purpose and helped people discover the initiative.", credentials: true
    },
    innovate: {
      label: "INNOVATE CONNECTA / CONTENT MARKETING",
      title: "Making student content click.",
      body: "Worked on student-focused content and event-promotion ideas, including messaging for a Food Technology session. The focus was making the topic relevant and useful to students."
    },
    laksya: {
      label: "LAKSYA 2.0 / EVENT ORGANISER & EVENT MARKETER",
      title: "From outreach to event day.",
      body: "Managed a Pan–North Karnataka event for 10th-standard students end to end. Responsibilities included approaching potential sponsors, communicating the event’s value, supporting sponsorship outreach, planning advertising and promotion, public relations, logistics and execution."
    },
    tedx: {
      label: "TEDx – PRE-MARKETING TEAM",
      title: "Building awareness ahead of the event.",
      body: "Contributed to the pre-marketing activities for a TEDx event organised at college, supporting its promotion and outreach. Played a part in building awareness and generating interest ahead of the event."
    },
    classroom: {
      label: "COLLEGE CLASSROOM PAGE / SOCIAL MEDIA MANAGEMENT",
      title: "A small audience. Big reach.",
      body: "Managed the college classroom social media page and created short-form content that reached well beyond its follower base. One reel crossed 100K views, while other reels received roughly 20K–30K views. The page’s traction showed how engaging content can travel beyond the size of its existing audience."
    }
  };
  const panel = document.querySelector("#project-window");
  document.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => {
    clickSound();
    const p = projects[button.dataset.project];
    if (!p || !panel) return;
    const credentials = p.credentials ? `<div class="credential-panel"><span class="eyebrow">SUPPORTING DOCUMENTS</span><p>Explore the Green Peddle internship certificate and recommendation letter.</p><div class="credential-actions"><a href="https://drive.google.com/drive/folders/1PcYuWG6kMgSG5OdiAA1MBWjjp_q0c2lT?usp=sharing" target="_blank" rel="noopener noreferrer">View certificate & recommendation letter ↗</a></div></div>` : "";
    const metrics = button.dataset.project === "classroom" ? `<div class="reach-stats"><div><b>100K+</b><small>ONE REEL</small></div><div><b>20K–30K</b><small>OTHER REELS</small></div><div><b>Beyond</b><small>FOLLOWER COUNT</small></div></div>` : "";
    panel.innerHTML = `<button class="close-project" aria-label="Close project">×</button><span class="eyebrow">${p.label}</span><h3>${p.title}</h3><p>${p.body}</p>${metrics}${credentials}<span class="project-footnote">CASE FILE / SELECTED WORK</span>`;
    panel.classList.add("project-open");
    panel.querySelector(".close-project").addEventListener("click", () => panel.classList.remove("project-open"));
  }));


  // Native controls work inside each card. The separate expand button opens
  // the same video in the full-size viewer; desktop hover is a silent preview.
  const reelViewer = document.getElementById("reelViewer");
  const viewerVideo = reelViewer ? reelViewer.querySelector(".reel-viewer-video") : null;
  const viewerLabel = reelViewer ? reelViewer.querySelector(".reel-viewer-label") : null;
  const viewerClose = reelViewer ? reelViewer.querySelector(".reel-viewer-close") : null;
  let activePreview = null;

  function closeReelViewer() {
    if (!reelViewer || !viewerVideo) return;
    viewerVideo.pause();
    viewerVideo.removeAttribute("src");
    viewerVideo.load();
    reelViewer.classList.remove("is-open");
    reelViewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("reel-viewer-open");
    if (activePreview) activePreview.pause();
    activePreview = null;
  }

  function openReelViewer(button) {
    if (!reelViewer || !viewerVideo || !button) return;
    const card = button.closest(".reel-embed-card");
    const preview = card ? card.querySelector(".reel-video") : null;
    const source = preview && preview.querySelector("source")
      ? preview.querySelector("source").getAttribute("src")
      : (preview ? preview.getAttribute("src") : "");
    if (!source) return;

    activePreview = preview;
    if (preview) preview.pause();
    viewerVideo.pause();
    viewerVideo.removeAttribute("src");
    viewerVideo.src = source;
    viewerVideo.muted = false;
    viewerVideo.defaultMuted = false;
    viewerVideo.volume = 1;
    viewerVideo.controls = true;
    viewerVideo.playsInline = true;
    viewerVideo.preload = "auto";

    if (viewerLabel) {
      const tag = card.querySelector(".reel-tag");
      viewerLabel.textContent = tag ? tag.textContent : "";
    }
    reelViewer.classList.add("is-open");
    reelViewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("reel-viewer-open");
    viewerVideo.load();
    const playAttempt = viewerVideo.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => viewerVideo.focus());
    }
    if (viewerClose) viewerClose.focus();
  }

  document.querySelectorAll(".creativity-page .reel-embed-card").forEach(card => {
    const preview = card.querySelector(".reel-video");
    const expand = card.querySelector(".reel-expand-button");
    if (!preview) return;

    preview.muted = false;
    preview.defaultMuted = false;
    preview.controls = true;
    preview.removeAttribute("muted");
    preview.setAttribute("controls", "");
    preview.tabIndex = 0;

    // A deliberate play interaction always restores audio, even if the
    // pointer previously triggered a muted hover preview.
    const enableAudioForUserPlayback = () => {
      preview.muted = false;
      preview.defaultMuted = false;
    };
    preview.addEventListener("pointerdown", enableAudioForUserPlayback, true);
    preview.addEventListener("keydown", event => {
      if (event.key === " " || event.key === "Enter") enableAudioForUserPlayback();
    }, true);

    if (expand) {
      expand.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        openReelViewer(expand);
      });
    }

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      card.addEventListener("pointerenter", event => {
        if (event.target.closest && event.target.closest(".reel-expand-button")) return;
        if (reelViewer && reelViewer.classList.contains("is-open")) return;
        if (preview.paused) {
          preview.muted = true;
          const attempt = preview.play();
          if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
        }
      });
      card.addEventListener("pointerleave", () => {
        preview.pause();
        preview.muted = false;
      });
    }
  });

  if (viewerClose) viewerClose.addEventListener("click", closeReelViewer);
  if (reelViewer) {
    reelViewer.addEventListener("click", event => {
      if (event.target === reelViewer) closeReelViewer();
    });
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && reelViewer && reelViewer.classList.contains("is-open")) {
      closeReelViewer();
    }
  });

  // Gentle reveal on scroll.
  const revealEls = document.querySelectorAll(".door-card,.timeline-item,.evidence-card,.reel-tile,.intro-strip");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    }), {threshold: 0.12});
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add("revealed"));
});

// SLOW, SUBTLE VIDEO MOVEMENT

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("heroVideo");

  if (!video) return;

  video.playbackRate = 0.8;

  video.addEventListener("loadedmetadata", () => {
    video.playbackRate = 0.8;
  });
});
