// Toggle details on card click
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
  });
});

// Search filter
document.getElementById("search").addEventListener("keyup", function() {
  let value = this.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(value) ? "" : "none";
  });
});
