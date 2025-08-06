// 1. Speech to Text using Web Speech API
function startListening() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-US';

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById('userText').textContent = transcript;
    sendToChatbot(transcript);
  };

  recognition.start();
}

// 2. Sending text to OpenAI API (Replace with your own key securely)
async function sendToChatbot(text) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_OPENAI_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: text }]
    })
  });

  const data = await response.json();
  const botMessage = data.choices[0].message.content;

  document.getElementById('botResponse').textContent = botMessage;
  speak(botMessage);
}

// 3. Text to Speech
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}
