const executeBtn = document.getElementById("Execute");
let message = document.getElementById("sent-count");
let wordDisply = document.getElementById("words");

executeBtn.addEventListener("click", function () {
  let userinput = document.getElementById("sentence").value;
  let cleanInput = userinput.replace(/[^a-zA-Z0-9 ]/g, "");

  // Check console for button functionality
  console.log(userinput);

  let wordCount = 0;

  // let finalWords = ""
  for (let i = 0; i < cleanInput.length; i++) {
    if (cleanInput[i] === " ") {
      wordCount++;
    }
  }
  let finalCount = wordCount + 1;

  //check desired output
  console.log("Your word count: " + finalCount);

  message.value = finalCount;

  let words = cleanInput.trim().split(" ");

  wordDisply.innerHTML = "";
  for (let i = 0; i < words.length; i++) {
    let seperateWords = document.createElement("span");
    seperateWords.textContent = words[i];
    seperateWords.style.textDecoration = "underline";

    wordDisply.appendChild(seperateWords);
    wordDisply.appendChild(document.createTextNode(" "));
  }
  console.log("word display: ", wordDisply);

  // wordDisply.textContent = userinput
  // finalWords += wordDisply.style.textDecoration = "underline"
});
