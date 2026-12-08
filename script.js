const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".pattern-card");
const count = document.querySelector("#count");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    let visible = 0;

    filters.forEach((item) => item.classList.toggle("active", item === button));

    cards.forEach((card) => {
      const show = selected === "all" || card.dataset.kind === selected;
      card.hidden = !show;
      if (show) visible += 1;
    });

    count.textContent = visible + " ta namuna";
  });
});