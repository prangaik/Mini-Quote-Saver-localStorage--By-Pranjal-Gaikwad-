// ---------- Load existing quotes from localStorage ----------
let quotes = JSON.parse(localStorage.getItem("quotes")) || [];





// ----- DOM elements ----------
const quoteInput = document.getElementById("quoteInput");
const addBtn = document.getElementById("addBtn");
const quoteList = document.getElementById("quoteList");
 

//---- Render Function ----------
function renderQuotes() {
  quoteList.innerHTML = ""; // clear UI

  quotes.forEach((quote, index) => {
    const li = document.createElement("li");
    li.textContent = quote;

    // delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.marginLeft = "10px";

    delBtn.addEventListener("click", () => {
      quotes.splice(index, 1);// remove from array
      localStorage.setItem("quotes", JSON.stringify(quotes)); // save
      renderQuotes(); // re-render
    });

    li.appendChild(delBtn);
    quoteList.appendChild(li);
  });
}

// ---------- Add Quote ----------
addBtn.addEventListener("click", () => {
  const text = quoteInput.value.trim();
  if (text === "") return;

  quotes.push(text); // add to array
  localStorage.setItem("quotes", JSON.stringify(quotes));// save
  quoteInput.value = "";   // clear input

  renderQuotes(); // show updated list
});

// ---------- Initial render ----------
renderQuotes();
