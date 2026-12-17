const search = document.getElementById("paper-filter");
const papers = Array.from(document.querySelectorAll(".papers .paper"));
const empty = document.getElementById("no-papers");

function filterPapers() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  for (const paper of papers) {
    const text = paper.textContent.toLowerCase();
    const match = words.every((word) => text.includes(word));
    paper.closest("li").hidden = !match;
    if (match) matches++;
  }
  empty.hidden = matches > 0;
}

search.addEventListener("input", filterPapers);
filterPapers();

document.querySelector('a[href="#publications"]').addEventListener("click", () => {
  if (document.querySelector("#navbarNav.show")) document.querySelector(".navbar-toggler").click();
});
