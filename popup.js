async function correctGrammar(text) {
  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      text: text,
      language: "en-US"
    })
  });

  const result = await response.json();
  let corrected = text;

  result.matches.reverse().forEach(match => {
    const replacement = match.replacements[0]?.value;
    if (replacement) {
      corrected = corrected.slice(0, match.offset) + replacement + corrected.slice(match.offset + match.length);
    }
  });

  return corrected;
}

async function translateBengaliToEnglish(text) {
  const response = await fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(text)}`
  );
  const data = await response.json();
  return data[0][0][0];
}

document.getElementById("translateBtn").addEventListener("click", async () => {
  const inputText = document.getElementById("inputText").value;

  let translatedText = inputText;

  // ✅ Proper regex for Bengali Unicode characters
  if (/[\u0980-\u09FF]/.test(inputText)) {
    translatedText = await translateBengaliToEnglish(inputText);
  }

  // Then correct grammar in English
  const corrected = await correctGrammar(translatedText);

  document.getElementById("output").innerText = corrected;
});