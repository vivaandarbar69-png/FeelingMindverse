const micButton = document.getElementById("micButton");
const micStatus = document.getElementById("micStatus");
const moodEl = document.getElementById("mood");
const messageEl = document.getElementById("message");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  moodEl.textContent = "❌ Speech Recognition not supported in this browser.";
} else {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micButton.addEventListener("click", () => {
    micButton.classList.add("listening");
    micStatus.textContent = "🎧 Listening...";
    moodEl.textContent = "";
    messageEl.textContent = "";
    recognition.start();
  });

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript.toLowerCase();
    console.log("You said:", text);
    micButton.classList.remove("listening");
    micStatus.textContent = "✅ Heard you!";
    analyzeMood(text);
  };

  recognition.onerror = (event) => {
    console.error("Recognition error:", event.error);
    micButton.classList.remove("listening");
    micStatus.textContent = "⚠️ Mic Error. Please check permissions.";
    moodEl.textContent = "";
    messageEl.textContent = "";
  };

  recognition.onend = () => {
    micButton.classList.remove("listening");
    micStatus.textContent = "Click to talk again 🎙️";
  };
}

function analyzeMood(text) {
  let mood = "";
  let message = "";

  if (text.includes("happy") || text.includes("good") || text.includes("great")) {
    mood = "😊 Happy Mood";
    message = "That's wonderful! Keep smiling and shining.";
  } 
  else if (text.includes("sad") || text.includes("lonely") || text.includes("upset")) {
    mood = "😔 Feeling Sad";
    message = "It’s okay to feel low sometimes. You’ll bounce back soon!";
  } 
  else if (text.includes("angry") || text.includes("mad") || text.includes("frustrated")) {
    mood = "😡 Angry Mood";
    message = "Take a deep breath... Calmness gives you control.";
  } 
  else {
    mood = "🤔 Not Sure";
    message = "Your emotions are unique — and that’s perfectly okay.";
  }

  moodEl.textContent = mood;
  messageEl.textContent = message;
  speak(message);
}

function speak(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.pitch = 1;
  utter.rate = 1;
  window.speechSynthesis.speak(utter);
}
