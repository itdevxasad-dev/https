let nameInput = document.getElementById("name");
let numberInput = document.getElementById("number");
let btn = document.getElementById("btn");
let namesDiv = document.getElementById("names");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function renderContacts() {
  namesDiv.innerHTML = "";
  contacts.forEach((c, i) => {
    let div = document.createElement("div");
    div.className = "contact";
    div.innerHTML = `
          <div class="contact-info">
            <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png">
            <div>
              <p><strong>${c.name}</strong></p>
              <small>${c.number}</small>
            </div>
          </div>
          <div class="icons">
            <button class="edit" onclick="editContact(${i})">✏️</button>
            <button class="delete" onclick="deleteContact(${i})">🗑️</button>
          </div>
        `;
    namesDiv.appendChild(div);
  });
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

btn.addEventListener("click", () => {
  let name = nameInput.value.trim();
  let number = numberInput.value.trim();
  if (!name || !number) return alert("Fill in both fields!");
  contacts.push({ name, number });
  nameInput.value = "";
  numberInput.value = "";
  renderContacts();
});

function deleteContact(index) {
  contacts.splice(index, 1);
  renderContacts();
}

function editContact(index) {
  let newName = prompt("Enter new name:", contacts[index].name);
  let newNumber = prompt("Enter new number:", contacts[index].number);
  if (newName && newNumber) {
    contacts[index].name = newName;
    contacts[index].number = newNumber;
    renderContacts();
  }
}

renderContacts();
