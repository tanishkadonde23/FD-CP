// DOM Elements
const darkToggle = document.getElementById('darkToggle');
const inputButtons = document.querySelectorAll('.input-btn');
const inputContents = document.querySelectorAll('.input-content');
const submitBtn = document.getElementById('submitQuery');
const chatContainer = document.querySelector('.chat-container');
const confidenceMeter = document.querySelector('.meter-fill');
const confidenceValue = document.querySelector('.meter-value');
const escalationNotice = document.querySelector('.escalation-notice');
const feedbackButtons = document.querySelectorAll('.feedback-btn');
const notification = document.querySelector('.notification');

// Sample responses for different query types
const sampleResponses = {
  wheat: {
    text: "Yellowing wheat leaves could indicate nitrogen deficiency or fungal infection. Consider soil testing and applying balanced fertilizer. If patterns suggest disease, fungicide application may be needed.",
    confidence: 75
  },
  tomato: {
    text: "For tomatoes in summer, water deeply 2-3 times per week, ensuring soil is moist but not waterlogged. Mulch around plants to retain moisture and prevent evaporation.",
    confidence: 90
  },
  pest: {
    text: "This appears to be aphid damage. Consider introducing natural predators like ladybugs, or use neem oil spray. For severe infestations, appropriate insecticides may be necessary.",
    confidence: 65
  },
  default: {
    text: "Based on our knowledge base, I recommend consulting with a local agricultural expert for your specific situation. Your query has been forwarded to an expert for detailed advice.",
    confidence: 45
  }
};

// Dark Mode Toggle
darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

// Language Toggle
document.getElementById('languageToggle').addEventListener('click', function() {
  if (this.textContent === 'EN 🇬🇧') {
    this.textContent = 'HI 🇮🇳';
    showNotification('Language changed to Hindi', 'success');
  } else {
    this.textContent = 'EN 🇬🇧';
    showNotification('Language changed to English', 'success');
  }
});

// Input Method Switching
inputButtons.forEach(button => {
  button.addEventListener('click', () => {
    const inputType = button.dataset.input;

    // Update active button
    inputButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Show corresponding input content
    inputContents.forEach(content => {
      if (content.classList.contains(`${inputType}-input-content`)) {
        content.style.display = 'block';
      } else {
        content.style.display = 'none';
      }
    });
  });
});

// Submit Query
submitBtn.addEventListener('click', () => {
  const activeInput = document.querySelector('.input-btn.active').dataset.input;
  let queryText = '';

  if (activeInput === 'text') {
    queryText = document.querySelector('.text-input').value.trim();
  } else if (activeInput === 'voice') {
    queryText = "Voice query about crop issues"; // Simulated voice-to-text
  } else {
    queryText = "Image query about plant health"; // Simulated image analysis
  }

  if (!queryText) {
    showNotification('Please enter a question first', 'error');
    return;
  }

  // Add user message to chat
  addMessage(queryText, 'user', activeInput);

  // Clear input
  if (activeInput === 'text') {
    document.querySelector('.text-input').value = '';
  }

  // Show loading state
  const loadingMsg = document.createElement('div');
  loadingMsg.className = 'message ai';
  loadingMsg.innerHTML = `
    <div class="message-header">
      <span>AgriAi Assistant</span>
      <span>Just now</span>
    </div>
    <p><i class="fas fa-spinner fa-spin"></i> Analyzing your question...</p>
  `;
  chatContainer.appendChild(loadingMsg);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // Simulate AI processing delay
  setTimeout(() => {
    // Remove loading message
    chatContainer.removeChild(loadingMsg);

    // Generate AI response based on query content
    let response = sampleResponses.default;

    if (queryText.toLowerCase().includes('wheat')) {
      response = sampleResponses.wheat;
    } else if (queryText.toLowerCase().includes('tomato')) {
      response = sampleResponses.tomato;
    } else if (queryText.toLowerCase().includes('pest') || queryText.toLowerCase().includes('insect')) {
      response = sampleResponses.pest;
    }

    // Add AI response to chat
    addMessage(response.text, 'ai');

    // Update confidence meter
    confidenceMeter.style.width = `${response.confidence}%`;
    confidenceValue.textContent = `${response.confidence}%`;

    // Show escalation notice if confidence is low
    if (response.confidence < 60) {
      escalationNotice.style.display = 'flex';
      addToHistory(queryText, activeInput, 'escalated');
    } else {
      escalationNotice.style.display = 'none';
      addToHistory(queryText, activeInput, 'resolved');
    }

    showNotification('Response generated successfully', 'success');
  }, 2000);
});

// Add message to chat
function addMessage(text, sender, type = 'text') {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${sender}`;

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let typeIcon = '<i class="fas fa-keyboard"></i>';
  if (type === 'image') typeIcon = '<i class="fas fa-camera"></i>';
  if (type === 'voice') typeIcon = '<i class="fas fa-microphone"></i>';

  messageEl.innerHTML = `
    <div class="message-header">
      <span>${sender === 'user' ? 'You' : 'AgriAi Assistant'} ${sender === 'user' ? typeIcon : ''}</span>
      <span>${timeString}</span>
    </div>
    <p>${text}</p>
  `;

  chatContainer.appendChild(messageEl);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Add query to history
function addToHistory(text, type, status) {
  const historyList = document.querySelector('.history-list');
  const historyItem = document.createElement('div');

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString();

  let typeIcon = '<i class="fas fa-keyboard"></i> Text';
  if (type === 'image') typeIcon = '<i class="fas fa-camera"></i> Image';
  if (type === 'voice') typeIcon = '<i class="fas fa-microphone"></i> Voice';

  let statusClass = 'status-resolved';
  let statusText = 'Resolved';
  if (status === 'pending') {
    statusClass = 'status-pending';
    statusText = 'Processing';
  } else if (status === 'escalated') {
    statusClass = 'status-escalated';
    statusText = 'With Expert';
  }

  historyItem.className = `history-item ${status}`;
  historyItem.innerHTML = `
    <div class="history-header">
      <div class="history-type">${typeIcon}</div>
      <div class="history-time">${dateString} ${timeString}</div>
    </div>
    <div class="history-text">${text}</div>
    <span class="history-status ${statusClass}">${statusText}</span>
  `;

  historyList.insertBefore(historyItem, historyList.firstChild);
}

// Feedback buttons
feedbackButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    feedbackButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (btn.classList.contains('positive')) {
      showNotification('Thanks for your feedback!', 'success');
    } else {
      showNotification('We\'ll improve our responses. Thank you!', 'error');
    }
  });
});

// Voice input simulation
document.querySelector('.voice-input i').addEventListener('click', function() {
  const voiceInput = this.closest('.voice-input');
  const status = voiceInput.querySelector('.recording-status');

  voiceInput.classList.toggle('active');
  if (voiceInput.classList.contains('active')) {
    status.textContent = 'Recording...';
    this.classList.remove('fa-microphone');
    this.classList.add('fa-microphone-slash');

    // Simulate speech recognition
    setTimeout(() => {
      voiceInput.classList.remove('active');
      status.textContent = 'Not recording';
      this.classList.remove('fa-microphone-slash');
      this.classList.add('fa-microphone');

      // Simulate recognized speech
      document.querySelector('.text-input').value = 'How to treat brown spots on tomato leaves?';
      showNotification('Voice query processed', 'success');
    }, 3000);
  } else {
    status.textContent = 'Not recording';
    this.classList.remove('fa-microphone-slash');
    this.classList.add('fa-microphone');
  }
});

// Show notification function
function showNotification(message, type) {
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  notification.innerHTML = `<i class="fas ${icon}"></i><div class="notification-content">${message}</div>`;
  notification.className = `notification ${type}`;
  notification.classList.add('show');

  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// Image upload simulation
document.querySelector('.upload-area').addEventListener('click', function() {
  showNotification('Image upload functionality would be implemented here', 'success');

  // Simulate image preview
  const preview = this.nextElementSibling;
  if (preview && preview.classList.contains('image-preview')) {
    preview.style.display = 'block';
    preview.querySelector('img').src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%23f0f0f0"/><text x="100" y="75" font-family="Arial" font-size="12" text-anchor="middle" fill="%23333">Image Preview</text></svg>';
  }
});

async function submitQuery(queryText) {
  await fetch("http://localhost:5000/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ farmerId: 1, text: queryText })
  });
}

async function checkAnswers() {
  const res = await fetch("http://localhost:5000/farmer/1");
  const queries = await res.json();
  const chatContainer = document.querySelector(".chat-container");
  chatContainer.innerHTML = "";
  queries.forEach(q => {
    const div = document.createElement("div");
    div.classList.add("message", q.answer ? "ai" : "user");
    div.innerHTML = `
      <div class="message-header">
        <span>${q.answer ? "Expert" : "You"}</span>
        <span>${new Date(q.id).toLocaleTimeString()}</span>
      </div>
      <p>${q.answer ? q.answer : q.text}</p>
    `;
    chatContainer.appendChild(div);
  });
}

// Connect submit button to backend
submitBtn.addEventListener('click', async () => {
  const activeInput = document.querySelector('.input-btn.active').dataset.input;
  let queryText = '';

  if (activeInput === 'text') {
    queryText = document.querySelector('.text-input').value.trim();
  } else if (activeInput === 'voice') {
    queryText = "Voice query about crop issues"; // Simulated voice-to-text
  } else {
    queryText = "Image query about plant health"; // Simulated image analysis
  }

  if (!queryText) {
    showNotification('Please enter a question first', 'error');
    return;
  }

  // Add user message to chat locally
  addMessage(queryText, 'user', activeInput);

  // Clear input
  if (activeInput === 'text') {
    document.querySelector('.text-input').value = '';
  }

  // Send query to backend
  try {
    await submitQuery(queryText);
    showNotification('Query submitted to the expert', 'success');
  } catch (err) {
    showNotification('Failed to submit query', 'error');
  }
});

setInterval(checkAnswers, 5000); // auto-refresh every 5 sec
