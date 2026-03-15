const dialog = document.getElementById("myDialog");
const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const okBtn = document.getElementById("okBtn");
const cardContainer = document.querySelector(".cardContainer");

const myLibrary = [];
function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
  this.id = crypto.randomUUID();
  this.info = () => {
    return `${this.isRead ? "read" : "not read yet"}`;
  };
}
Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};
addBtn.addEventListener("click", () => {
  dialog.showModal();
});
function addBookToLibrary(title, author, pages, isRead) {
  const book = new Book(title, author, pages, isRead);
  myLibrary.push(book);
}
okBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;
  if (!title || !author || !pages)
    return alert("Enter title, author and pages");

  addBookToLibrary(title, author, pages, isRead);
  dialog.close();
  displayLibrary();
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("pages").value = "";
  document.getElementById("isRead").checked = false;
});
function displayLibrary() {
  cardContainer.innerHTML = "";
  for (let i = 0; i < myLibrary.length; i++) {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const h5 = document.createElement("h5");
    const p = document.createElement("p");
    const span = document.createElement("span");
    const buttons = document.createElement("div");
    const button1 = document.createElement("button");
    const button2 = document.createElement("button");
    const updateSpanColor = () => {
      if (span.textContent === "not read yet") {
        span.style.color = "red";
      } else {
        span.style.color = "green";
      }
    };
    button1.addEventListener("click", () => {
      myLibrary[i].toggleRead();
      span.textContent = myLibrary[i].isRead ? "read" : "not read yet";
      updateSpanColor();
    });
    button2.addEventListener("click", () => {
      const index = myLibrary.findIndex((book) => book.id === div.dataset.id);
      if (index > -1) myLibrary.splice(index, 1);

      cardContainer.removeChild(div);
    });
    h3.textContent = myLibrary[i].title;
    h5.textContent = myLibrary[i].author;
    p.textContent = Number(myLibrary[i].pages) + " pages";
    span.textContent = myLibrary[i].info();
    button1.textContent = "Toggle Read";
    button2.textContent = "Delete";

    updateSpanColor();

    div.classList.add("cardDisplay");
    div.dataset.id = myLibrary[i].id;
    div.appendChild(h3);
    div.appendChild(h5);
    div.appendChild(p);
    div.appendChild(span);
    buttons.classList.add("buttons");
    div.appendChild(buttons);
    buttons.appendChild(button1);
    buttons.appendChild(button2);
    cardContainer.appendChild(div);
  }
}
cancelBtn.addEventListener("click", () => {
  dialog.close();
});
