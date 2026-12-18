const examples = document.querySelectorAll(".ag-picks button");
function showExample(selected) {
  for (const button of examples) {
    button.setAttribute("aria-pressed", String(button === selected));
    document.getElementById(button.getAttribute("aria-controls")).hidden = button !== selected;
  }
}
for (const button of examples) {
  button.addEventListener("click", () => showExample(button));
}
showExample(examples[0]);

const watch = document.getElementById("watch-demo");
watch.hidden = false;
watch.addEventListener("click", () => {
  const video = document.createElement("iframe");
  video.src = "https://www.youtube-nocookie.com/embed/bSp-foRDH5M?autoplay=1";
  video.title = "Демонстрация Google Antigravity 2.0";
  video.allow = "autoplay; fullscreen; picture-in-picture";
  watch.closest("p").after(video);
  watch.hidden = true;
  video.focus();
  video.scrollIntoView({ block: "center" });
});
