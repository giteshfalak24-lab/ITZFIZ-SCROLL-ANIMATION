gsap.registerPlugin(ScrollTrigger);

window.onload = () => {

  const car = document.getElementById("car");
  const trail = document.getElementById("trail");
  const letters = gsap.utils.toArray(".value-letter");
  const boxes = gsap.utils.toArray(".text-box");

  const carWidth = car.offsetWidth;
  const roadWidth = document.querySelector(".road").offsetWidth;
  const endX = roadWidth - carWidth;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".section",
      start: "top top",
      end: () => "+=" + roadWidth,
      scrub: true,
      pin: ".track"
    }
  });

  tl.to(car, {
    x: endX,
    ease: "none",
    duration: 1.1, // Matches total timeline length (last box fades at 0.6 + 0.5 counter duration = 1.1 total)
    onUpdate: function () {
      const carX = gsap.getProperty(car, "x") + carWidth / 2;

      letters.forEach(letter => {
        const rect = letter.getBoundingClientRect();
        if (carX >= rect.left) {
          letter.style.opacity = 1;
        } else {
          letter.style.opacity = 0;
        }
      });

      gsap.set(trail, {
        width: gsap.getProperty(car, "x") + carWidth
      });
    }
  });

  // Animate boxes
  boxes.forEach((box, i) => {
    tl.to(box, {
      opacity: 1,
      scale: 1,
      duration: 0.2
    }, i * 0.2);
  });

  // Counter animation tied to scroll progress
  boxes.forEach((box, i) => {
    const num = box.querySelector(".num-box");
    if (!num) return;

    const targetStr = num.dataset.value;
    const targetNum = parseFloat(targetStr) || 0;
    const suffix = targetStr.replace(/[0-9.]/g, '');

    const obj = { val: 0 };
    tl.to(obj, {
      val: targetNum,
      duration: 0.5,
      onUpdate: function () {
        num.innerText = Math.floor(obj.val) + suffix;
      }
    }, i * 0.2); // Start counting when the box appears
  });

  // Note: progress and .green-strip are not defined yet, so this code threw a ReferenceError
  // which broke the animation. I have commented it out so the rest of the file runs!
  /*
  const greenStrip = document.querySelector(".green-strip");

  if (progress > 0.6) {
    greenStrip.style.backgroundColor = "red";
  } else {
    greenStrip.style.backgroundColor = "#48c774"; // original green
  }
  */

};