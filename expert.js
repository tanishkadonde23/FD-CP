let farmerQueries = [
  { id: 1, farmerName: "Ramesh", query: "My tomato crops have yellow leaves. What should I do?", date: "2025-09-17", status: "Pending", expertAnswer: null },
  { id: 2, farmerName: "Anita", query: "Which fertilizer is best for rice in rainy season?", date: "2025-09-16", status: "Answered", expertAnswer: "Use urea and DAP in balanced ratio. Ensure water drainage." }
];

const queriesDiv = document.getElementById("queries");

function renderQueries() {
  queriesDiv.innerHTML = "";
  farmerQueries.forEach(q => {
    const card = document.createElement("div");
    card.className = "query-card";
    card.innerHTML = `
      <h3>👨‍🌾 ${q.farmerName}</h3>
      <p><strong>Query:</strong> ${q.query}</p>
      <p><small>📅 ${q.date}</small></p>
      <span class="status ${q.status.toLowerCase()}">${q.status}</span>
      ${q.status === "Pending"
        ? `<textarea placeholder="Write your answer..." id="answer-${q.id}"></textarea>
           <button onclick="submitAnswer(${q.id})">Submit Answer</button>`
        : `<p><strong>✅ Expert Answer:</strong> ${q.expertAnswer}</p>`
      }
    `;
    queriesDiv.appendChild(card);
  });
}

function submitAnswer(id) {
  const textarea = document.getElementById(`answer-${id}`);
  const answer = textarea.value.trim();
  if (answer) {
    const query = farmerQueries.find(q => q.id === id);
    query.expertAnswer = answer;
    query.status = "Answered";
    renderQueries();
  } else {
    alert("Please write an answer before submitting!");
  }
}

renderQueries();
