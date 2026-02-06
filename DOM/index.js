const bookList = document.querySelector("#book-list ul");
const addBook = document.getElementById("add-book");

bookList.addEventListener("click", (event) => {
  if (event.target.className === "delete") {
    const li = event.target.parentElement;
    li.remove();
  }
});

addBook.addEventListener("submit", (event) => {
  event.preventDefault();

  const li = document.createElement("li");
  const firstSpan = document.createElement("span");
  const secondSpan = document.createElement("span");

  const input = addBook.querySelector("input"); 
  const inputValue = input.value.trim();

  if (inputValue) {
    firstSpan.textContent = inputValue;
    secondSpan.textContent = "delete";
    secondSpan.className = "delete";

    li.appendChild(firstSpan);
    li.appendChild(secondSpan);

    bookList.appendChild(li);

    input.value = ""; 
  }
});