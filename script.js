let on = false;
const lamp = document.getElementById("lamp");
const text = document.getElementById("text");
const electrons = document.querySelectorAll(".electron");
const btn = document.getElementById("switch");


function toggle() {
  on = !on;

  if (on) {
    btn.innerText = "ON";
    lamp.classList.add("on");
    text.innerText = "Arus listrik mengalir dan lampu menyala.";

    electrons.forEach((e, i) => {
      e.style.opacity = 1;
      e.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(180px)" }
        ],
        {
          duration: 1000,
          iterations: Infinity,
          delay: i * 200
        }
      );
    });

  } else {
    btn.innerText = "OFF";
    lamp.classList.remove("on");
    text.innerText = "Saat saklar OFF, arus listrik tidak mengalir.";

    electrons.forEach(e => {
      e.style.opacity = 0;
    });
  }
}
