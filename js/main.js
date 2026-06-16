// Variables
let fullNameInput = document.getElementById("fullName"); //string
let phoneNumberInput = document.getElementById("phoneNumber"); //string
let emailInput = document.getElementById("email"); //string
let addressInput = document.getElementById("address"); //string
let groupInput = document.getElementById("group"); //string
let notesInput = document.getElementById("notes"); //string
let isEmergency = document.getElementById("emergency"); //boolean
let isFavorite = document.getElementById("favorite"); //boolean
let saveContactBtn = document.getElementById("saveContactBtn");
let updateContactBtnMain = document.getElementById("updateContactBtnMain");
let searchInput = document.getElementById("searchInput");
let currentIndex = -1;
let contactsData = JSON.parse(localStorage.getItem('contacts')) || []
let updatedIndex
// console.log(
//   fullNameInput,
//   phoneNumberInput,
//   emailInput,
//   addressInput,
//   groupInput,
//   notesInput,
//   isEmergency,
//   isFavorite,
//   saveContactBtn,
//   searchInput
// );

// Events

// Functions

displayContacts();
function addNewContact() {
    const newContact = {
        fullName: fullNameInput.value,
        phoneNumber: phoneNumberInput.value,
        email: emailInput.value,
        address: addressInput.value,
        notes: notesInput.value,
        group: groupInput.value,
        isEmergency: isEmergency.checked,
        isFavorite: isFavorite.checked,
    };
    contactsData.push(newContact);
    window.localStorage.setItem("contacts", JSON.stringify(contactsData));

    return newContact;
}

saveContactBtn.addEventListener("click", () => {
    const newContact = addNewContact();
    Swal.fire({
        title: "Contact Added successfully!",
        text: `${newContact.fullName} added to the list`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
    });

    clearData();
    hideModal();
    displayContacts();
});

updateContactBtnMain.addEventListener("click", () => {
    contactsData[currentIndex] = {
        fullName: fullNameInput.value,
        phoneNumber: phoneNumberInput.value,
        email: emailInput.value,
        address: addressInput.value,
        notes: notesInput.value,
        group: groupInput.value,
        isEmergency: isEmergency.checked,
        isFavorite: isFavorite.checked,
    };
    window.localStorage.setItem("contacts", JSON.stringify(contactsData));
    Swal.fire({
        title: "Contact Updated successfully!",
        text: `${contactsData[currentIndex].fullName} updated`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
    });

    currentIndex = -1;
    saveContactBtn.classList.remove("d-none");
    updateContactBtnMain.classList.add("d-none");

    clearData();
    hideModal();
    displayContacts();
});

// Reset form when clicking the "Add Contact" nav button
document.querySelector(".nav-btn").addEventListener("click", () => {
    currentIndex = -1;
    saveContactBtn.classList.remove("d-none");
    updateContactBtnMain.classList.add("d-none");
    clearData();
});

// clear Data Function
function clearData() {
    fullNameInput.value = "";
    addressInput.value = "";
    phoneNumberInput.value = "";
    notesInput.value = "";
    emailInput.value = "";
    isEmergency.checked = false;
    isFavorite.checked = false;
    document.getElementById('modelLabel').innerHTML = 'Add New Contact'
    saveContactBtn.classList.remove("d-none");
    updateContactBtnMain.classList.add("d-none");
}

// Hide Modal Function
function hideModal() {
    var myModal = document.getElementById("addContactModal");
    var instance = bootstrap.Modal.getOrCreateInstance(myModal);
    instance.hide();
}
// show Modal Function
function showModal() {
    clearData()
    var myModal = document.getElementById("addContactModal");
    var instance = bootstrap.Modal.getOrCreateInstance(myModal);
    instance.show();
}

// Display Contacts Function

// fav and emergency
/* <!-- Favorite Badge -->
                                                <span class="favorite-badge d-none">
                                                    <i class="fa-solid fa-star"></i>
                                                </span>

                                                <!-- Emergency Badge -->
                                                <span class="emergency-badge d-none">
                                                    <i class="fa-solid fa-heart-pulse"></i>
                                                </span>
fav and emergency */

function displayContacts() {
    let allContacts = ``;
    let emergencyContacts = "";
    let favContacts = "";
    let favCounter = 0;
    let emergencyCounter = 0;
    for (let i = 0; i < contactsData.length; i++) {
        const avatar = generateAvatar(contactsData[i].fullName)

        if (contactsData[i].isFavorite) {

            favContacts += `
                          <div class="contact-item">

                              <div class="d-flex align-items-center gap-3">

                                  <div class="avatar-sm" style="background:${avatar.color}">
                                     ${avatar.name}
                                  </div>

                                  <div class="contact-info">
                                      <h3>${contactsData[i].fullName}</h3>
                                      <p>${contactsData[i].phoneNumber || contactsData[i].phone || ''}</p>
                                  </div>

                              </div>
                              <a href="tel:${contactsData[i].phoneNumber || contactsData[i].phone || ''}"
                                  class="action-btn call-btn d-flex align-items-center justify-content-center">
                                  <i class="fa-solid fa-phone"></i>
                              </a>
                          </div>
        `;
            favCounter++;
        }
        if (contactsData[i].isEmergency) {
            emergencyCounter++;
            emergencyContacts += `   <div class="contact-item">

                              <div class="d-flex align-items-center gap-3">

                                  <div class="avatar-sm" style="background:${avatar.color}">
                                ${avatar.name}

                                  </div>

                                  <div class="contact-info">
                                      <h3>${contactsData[i].fullName}</h3>
                                      <p>${contactsData[i].phoneNumber || contactsData[i].phone || ''}</p>
                                  </div>

                              </div>

                              <a href="tel:${contactsData[i].phoneNumber || contactsData[i].phone || ''}"
                                  class="phone-btn phone-btn-emergency d-flex align-items-center justify-content-center text-decoration-none">
                                  <i class="fa-solid fa-phone"></i>
                              </a>

                          </div>

        `;
        }

        allContacts += getContactCardHTML(contactsData[i], i, avatar);
    }
    document.getElementById("rowData").innerHTML = allContacts;
    document.getElementById("totalCount").innerHTML = contactsData.length;
    document.getElementById("favCounter").innerHTML = favCounter;
    document.getElementById("emergencyCounter").innerHTML = emergencyCounter;
    document.getElementById('favoriteItems').innerHTML = favContacts;
    document.getElementById('emergencyItems').innerHTML = emergencyContacts
}

searchInput.addEventListener("input", function (e) {
    let searchIcon = document.querySelector(".search-icon");
    if (e.target.value.trim() === "") {
        searchIcon.classList.remove("d-none");
    } else {
        searchIcon.classList.add("d-none");
    }
    searchFunction();
});
document.addEventListener("click", function (e) {
    const starBtn = e.target.closest(".star-btn");

    if (starBtn) {
        const index = starBtn.dataset.index;

        contactsData[index].isFavorite = !contactsData[index].isFavorite;
        localStorage.setItem("contacts", JSON.stringify(contactsData));
        displayContacts();
    }

    const heartBtn = e.target.closest(".heart-btn");

    if (heartBtn) {
        const index = heartBtn.dataset.index;

        contactsData[index].isEmergency = !contactsData[index].isEmergency;
        localStorage.setItem("contacts", JSON.stringify(contactsData));

        displayContacts();
    }
});

function generateAvatar(fullName) {

    const avatar =
    {
        color: generateColor(fullName),
        name: fullName.trim().split(" ").map((word) => word[0]).slice(0, 2).join('').toUpperCase()

    }

    return avatar;
}

function generateColor(fullName) {
    const colors =
        [
            '#6366f1',
            '#3b82f6',
            '#f97316',
            '#ef4444',
            '#ec4899',
            '#10b981'

        ]
    return colors[fullName.length % colors.length]
}

// Delete function
function deleteContact(index) {
    Swal.fire({
        title: "Are you sure?",
        text: "This Contact Will Be Deleted",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: `${contactsData[index].fullName} has been deleted.`,
                icon: "success",
                timer: 1000,
                showConfirmButton: false,

            });
            contactsData.splice(index, 1)
            localStorage.setItem('contacts', JSON.stringify(contactsData))
            displayContacts()
            console.log(index);



        }
    })
}

// update function

function setUpdateContact(index) {
    currentIndex = index;
    saveContactBtn.classList.add("d-none");
    updateContactBtnMain.classList.remove("d-none");

    fullNameInput.value = contactsData[index].fullName;
    emailInput.value = contactsData[index].email;
    phoneNumberInput.value = contactsData[index].phoneNumber || contactsData[index].phone || "";
    addressInput.value = contactsData[index].address;
    notesInput.value = contactsData[index].notes;
    groupInput.value = contactsData[index].group;
    isEmergency.checked = contactsData[index].isEmergency;
    isFavorite.checked = contactsData[index].isFavorite || contactsData[index].isFav || false;
    document.getElementById('modelLabel').innerHTML = 'Update Contact'
}


function searchFunction() {
    const searchInputVal = document.getElementById('searchInput').value;
    let searchTerm = searchInputVal.trim().toLowerCase();
    console.log(searchTerm);
    let searchedContacts = ``;
    for (let i = 0; i < contactsData.length; i++) {
        const contact = contactsData[i];
        const fullName = contact.fullName || "";
        const phone = contact.phoneNumber || contact.phone || "";
        const email = contact.email || "";

        if (fullName.toLowerCase().includes(searchTerm)
            || phone.toLowerCase().includes(searchTerm)
            || email.toLowerCase().includes(searchTerm)) {
            
            const avatar = generateAvatar(fullName);
            searchedContacts += getContactCardHTML(contact, i, avatar);
        }
    }
    document.getElementById("rowData").innerHTML = searchedContacts;
}

function getContactCardHTML(contact, i, avatar) {
    return `       <div class="col-12 col-md-6">

                                  <div class="contact-card">

                                      <!-- Card Body -->
                                      <div class="contact-body">

                                          <div class="d-flex gap-3">

                                              <!-- Avatar -->
                                              <div style="background:${avatar.color}" class="contact-avatar position-relative ${contact.isEmergency ? "emergency" : ""} ${contact.isFavorite || contact.isFav ? "favorite" : ""}">

                                                  <div class="name-shortcut">
                                                  ${avatar.name}
                                                   </div>

                                                
                                              </div>

                                              <!-- Contact Details -->
                                              <div class="contact-details w-100">

                                                  <h3 class="contact-name">
                                                    ${contact.fullName}
                                                  </h3>

                                                  <!-- Phone -->
                                                  <div class="contact-line">

                                                      <div class="line-icon phone-icon">
                                                          <i class="fa-solid fa-phone fa-xs"></i>
                                                      </div>

                                                      <span>${contact.phoneNumber || contact.phone || ''}</span>

                                                  </div>

                                                  <!-- Email -->
                                                  <div class="contact-line">

                                                      <div class="line-icon mail-icon">
                                                          <i class="fa-solid fa-envelope fa-xs"></i>
                                                      </div>

                                                      <span>${contact.email || ''}</span> 

                                                  </div>

                                                  <!-- Location -->
                                                  <div class="contact-line">

                                                      <div class="line-icon location-icon">
                                                          <i class="fa-solid fa-location-dot fa-xs"></i>
                                                      </div>

                                                      <span>${contact.address || ''}</span>

                                                  </div>

                                                  <!-- Tags -->
                                                  <div class="contact-tags">

                                                      <span class="tag work-tag">
                                                          ${contact.group || ''}
                                                      </span>

                                                      <span class="tag emergency-tag  ${contact.isEmergency ? "d-flex" : "d-none"}">
                                                          <i class="fa-solid fa-heart-pulse"></i>
                                                          Emergency
                                                      </span>

                                                  </div>

                                              </div>

                                          </div>

                                      </div>

                                      <!-- Footer -->
                                      <div class="contact-footer">

                                          <!-- Left -->
                                          <div class="d-flex align-items-center gap-2">

                                              <a href="tel:${contact.phoneNumber || contact.phone || ''}"
                                                  class="action-btn call-btn d-flex align-items-center justify-content-center text-decoration-none">
                                                  <i class="fa-solid fa-phone"></i>
                                              </a>

                                              <a href="mailto:${contact.email || ''}"
                                                  class="action-btn mail-btn d-flex align-items-center justify-content-center text-decoration-none ">
                                                  <i class="fa-solid fa-envelope"></i>
                                              </a>

                                          </div>

                                          <!-- Right -->
                                          <div class="d-flex align-items-center gap-2">

                                              <!-- Favorite -->
                                          <button
                          class="action-btn star-btn ${contact.isFavorite || contact.isFav ? "active" : ""}"
                                      data-index="${i}">

                                <i class="fa-solid fa-star"></i>

                                </button>
                                              <!-- Emergency -->
                                              <button class="action-btn heart-btn ${contact.isEmergency ? "active" : ""}" data-index="${i}">
                                                  <i class="fa-solid fa-heart"></i>
                                              </button>

                                              <!-- Edit -->
                                              <button class="action-btn updateContactBtn " onclick="setUpdateContact(${i})" data-bs-toggle="modal"
                                                  data-bs-target="#addContactModal">

                                                  <i class="fa-solid fa-pen-to-square"  data-bs-toggle="modal" data-bs-target="#addContactModal" ></i>


                                              </button>

                                              <!-- Delete -->
                                              <button class="action-btn delete-btn" onclick="deleteContact(${i})">

                                                  <i class="fa-solid fa-trash"></i>

                                              </button>

                                          </div>

                                      </div>

                                  </div>

                              </div>
  `;
}
