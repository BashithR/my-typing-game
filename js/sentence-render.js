let sentenceElement = document.getElementById("sentence");

let startButton = document.getElementById("start-button");

let sentences = [
  "The quick brown fox jumps over the lazy dog.", 
  "A journey of a thousand miles begins with a single step.", 
  "To be or not to be, that is the question.", 
  "All that glitters is not gold.", 
  "In the middle of difficulty lies opportunity."
];

function getSentence() {
  let randomIndex = Math.floor(Math.random() *sentences.length);
  return sentences[randomIndex];
}

startButton.addEventListener("click", () => {
  let sentence = getSentence();
  sentenceElement.innerHTML = sentence;
  sentenceElement.classList.add("active");
});
