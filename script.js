const quotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Success doesn’t just find you. You have to go out and get it.",
  "Your limitation—it’s only your imagination.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Sometimes later becomes never. Do it now."
];

const quoteBox = document.getElementById("quote");
const newQuoteBtn = document.getElementById("new-quote");
const saveQuoteBtn = document.getElementById("save-quote");
const customQuoteInput = document.getElementById("custom-quote");
const themeToggle = document.getElementById("theme-toggle");

let userQuotes = JSON.parse(localStorage.getItem("userQuotes")) || [];

function getAllQuotes() {
  return [...quotes, ...userQuotes];
}

function getRandomQuote() {
  const allQuotes = getAllQuotes();
  const index = Math.floor(Math.random() * allQuotes.length);
  return allQuotes[index];
}

function displayQuote() {
  const quote = getRandomQuote();
  quoteBox.textContent = ""; // clear for typing effect
  let i = 0;
  const interval = setInterval(() => {
    quoteBox.textContent += quote.charAt(i);
    i++;
    if (i === quote.length) clearInterval(interval);
  }, 30);
}

newQuoteBtn.addEventListener("click", displayQuote);

saveQuoteBtn.addEventListener("click", () => {
  const newQuote = customQuoteInput.value.trim();
  if (newQuote) {
    userQuotes.push(newQuote);
    localStorage.setItem("userQuotes", JSON.stringify(userQuotes));
    customQuoteInput.value = "";
    alert("Quote saved!");
  } else {
    alert("Please write a quote.");
  }
});


let isDark = true;
themeToggle.addEventListener("click", () => {
  isDark = !isDark;
  document.body.style.background = isDark
    ? "linear-gradient(135deg, #6a11cb, #2575fc)"
    : "linear-gradient(135deg, #f6d365, #fda085)";
  themeToggle.textContent = isDark ? "🌙" : "☀️";
});

displayQuote(); 
