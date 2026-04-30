let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

displayContacts();

function addContact() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  if (name === "" || phone === "") {
    alert("Fill all fields");
    return;
  }

  contacts.push({
    name: name,
    phone: phone,
    favourite: false
  });

  saveData();
  displayContacts();

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";

  showMessage("Contact added successfully!");
}

function displayContacts() {
  let list = document.getElementById("list");
  let favList = document.getElementById("favList");
  let count = document.getElementById("count");

  list.innerHTML = "";
  favList.innerHTML = "";

  count.innerText = `Contact List (${contacts.length})`;

  contacts.forEach((c, index) => {

    let contactHTML = `
      <li class="card">
        <div class="left">
          <span class="star" onclick="toggleFav(${index})">
            ${c.favourite ? "⭐" : "☆"}
          </span>
          ${c.name} - ${c.phone}
        </div>
        <button class="delete" onclick="deleteContact(${index})">Delete</button>
      </li>
    `;

    if (c.favourite) {
      favList.innerHTML += contactHTML;
    } else {
      list.innerHTML += contactHTML;
    }
  });
}

function toggleFav(index) {
  contacts[index].favourite = !contacts[index].favourite;
  saveData();
  displayContacts();
}

function deleteContact(index) {
  contacts.splice(index, 1);
  saveData();
  displayContacts();
}

function saveData() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function showMessage(text) {
  let msg = document.getElementById("msg");
  msg.innerText = text;
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);
}