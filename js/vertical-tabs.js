document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".vtab-btn");
  if (!tabs.length) return;

  const images = document.querySelectorAll(".vtab-img");
  const prevBtn = document.querySelector(".vtabs-prev");
  const nextBtn = document.querySelector(".vtabs-next");
  const galleryWrapper = document.querySelector(".vtabs-gallery-wrapper");

  let activeIndex = 0;
  let isPaused = false;
  const AUTO_PLAY_DURATION = 5000;
  let progressStart = 0;
  let animationFrame;

  function setProgress() {
    if (isPaused) {
      progressStart = Date.now() - getCurrentProgress();
      animationFrame = requestAnimationFrame(setProgress);
      return;
    }
    
    let elapsed = Date.now() - progressStart;
    if (elapsed > AUTO_PLAY_DURATION) {
      handleNext();
      return;
    }
    
    let percent = (elapsed / AUTO_PLAY_DURATION) * 100;
    const activeTab = tabs[activeIndex];
    const progressFill = activeTab.querySelector(".vtab-progress-fill");
    if (progressFill) progressFill.style.height = percent + "%";
    
    animationFrame = requestAnimationFrame(setProgress);
  }
  
  function getCurrentProgress() {
    const activeTab = tabs[activeIndex];
    const progressFill = activeTab.querySelector(".vtab-progress-fill");
    if (progressFill && progressFill.style.height) {
       return (parseFloat(progressFill.style.height) / 100) * AUTO_PLAY_DURATION;
    }
    return 0;
  }

  function startTimer() {
    cancelAnimationFrame(animationFrame);
    progressStart = Date.now();
    isPaused = false;
    animationFrame = requestAnimationFrame(setProgress);
  }

  function render(direction) {
    tabs.forEach((tab, index) => {
      const descWrap = tab.querySelector(".vtab-desc-wrap");
      const progressFill = tab.querySelector(".vtab-progress-fill");
      if (index === activeIndex) {
        tab.classList.add("active");
        descWrap.style.height = descWrap.scrollHeight + "px";
        descWrap.style.opacity = "1";
      } else {
        tab.classList.remove("active");
        descWrap.style.height = "0";
        descWrap.style.opacity = "0";
        if (progressFill) progressFill.style.height = "0%";
      }
    });

    images.forEach((img, index) => {
      img.style.transition = "transform 0.7s ease, opacity 0.4s ease, top 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      
      if (index === activeIndex) {
        img.style.zIndex = 1;
        img.style.opacity = 1;
        img.style.top = "0";
        img.style.transform = "scale(1)";
      } else {
        img.style.zIndex = 0;
        img.style.opacity = 0;
        // Directional logic 1 = Next, -1 = Prev
        if (direction === 1) {
             img.style.top = "-100%";
        } else if (direction === -1) {
             img.style.top = "100%";
        }
      }
    });

    startTimer();
  }

  function handleNext() {
    activeIndex = (activeIndex + 1) % tabs.length;
    render(1);
  }

  function handlePrev() {
    activeIndex = (activeIndex - 1 + tabs.length) % tabs.length;
    render(-1);
  }

  nextBtn.addEventListener("click", () => handleNext());
  prevBtn.addEventListener("click", () => handlePrev());

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      if (index === activeIndex) return;
      let direction = index > activeIndex ? 1 : -1;
      activeIndex = index;
      render(direction);
    });
  });

  galleryWrapper.addEventListener("mouseenter", () => isPaused = true);
  galleryWrapper.addEventListener("mouseleave", () => isPaused = false);
  galleryWrapper.addEventListener("click", () => handleNext());

  // Init
  let initialTab = tabs[0].querySelector(".vtab-desc-wrap");
  if(initialTab) {
      initialTab.style.height = initialTab.scrollHeight + "px";
  }
  render(1);
});
