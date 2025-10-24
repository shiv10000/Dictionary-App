const form = document.querySelector("form");
const resultDev = document.querySelector(".result");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getWordInfo(form.elements[0].value);
});

const getWordInfo = async (word) => {
  const api = "https://api.dictionaryapi.dev/api/v2/entries/en/";
  try {
    resultDev.innerHTML = `<p>Fetching the results</p>`; 
    const response = await fetch(api + `${word}`);
    const data = await response.json();
    const actualObject = data[0];
     console.log(actualObject);
    let definitions = actualObject.meanings[0].definitions[0];

    resultDev.innerHTML = `
      <h2><strong>Word: </strong>${actualObject.word}</h2>
      <p class="partsOfSpeech">${actualObject.meanings[0].partOfSpeech}</p>
      <p class="meaning"><strong>Meaning: </strong>${
        definitions.definition === undefined
          ? "Not found"
          : definitions.definition
      }</p>
      <p class="example"><strong>Example: </strong>${
        definitions.example === undefined ? "Not found" : definitions.example
      }</p>
       <p class="example"><strong>Antonyms: </strong></p>
    `;

    if (definitions.antonyms.length === 0){
       resultDev.innerHTML += `Not found <br>`;
        
    }
    else{
      for (let i = 0; i < definitions.antonyms.length; i++) {
        resultDev.innerHTML += `<li>${definitions.antonyms[i]}</li>`;
      }
    }

    resultDev.innerHTML += `<button class="read">Read More</buttton>`
    const button = document.querySelector(".read");
    button.addEventListener('click',(e)=>{
      const url = actualObject.sourceUrls;
      window.open(url, "_blank");
    })


      
  } catch (error) {
    resultDev.innerHTML = `<p>Word not found or error fetching data.</p>`;
  }
 
};
