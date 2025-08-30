console.log('Hello, World!');

function greet() {
  const guest = prompt('What is your name?')
  const viewName = document.getElementById('guest-name');
  if(guest) {
    viewName.textContent = guest;
  };
}

greet();

const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const dobInput = document.getElementById("dob");
const genderInputs = document.getElementsByName("gender");
const messageInput = document.getElementById("message");
const resultDiv = document.getElementById("result");

// error elements
const nameError = document.getElementById("nameError");
const dobError = document.getElementById("dobError");
const genderError = document.getElementById("genderError");
const messageError = document.getElementById("messageError");

// --- Real-time validation ---
nameInput.addEventListener("input", () => {
  if (!/^[A-Za-z\s]*$/.test(nameInput.value)) {
    nameError.classList.remove("hidden");
  } else {
    nameError.classList.add("hidden");
  }
});

dobInput.addEventListener("input", () => {
  const dobValue = new Date(dobInput.value);
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  if (dobInput.value && dobValue > todayDate) {
    dobError.classList.remove("hidden");
  } else {
    dobError.classList.add("hidden");
  }
});

messageInput.addEventListener("input", () => {
  if (!messageInput.value.trim()) {
    messageError.classList.remove("hidden");
  } else {
    messageError.classList.add("hidden");
  }
});

[...genderInputs].forEach(radio => {
  radio.addEventListener("change", () => {
    genderError.classList.add("hidden");
  });
});

// --- Form submit ---
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  // Validasi Nama
  if (!/^[A-Za-z\s]+$/.test(nameInput.value.trim())) {
    nameError.classList.remove("hidden");
    isValid = false;
  } else {
    nameError.classList.add("hidden");
  }

  // Validasi DOB
  const dobValue = new Date(dobInput.value);
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  if (!dobInput.value || dobValue > todayDate) {
    dobError.classList.remove("hidden");
    isValid = false;
  } else {
    dobError.classList.add("hidden");
  }

  // Validasi Gender
  if (![...genderInputs].some(input => input.checked)) {
    genderError.classList.remove("hidden");
    isValid = false;
  } else {
    genderError.classList.add("hidden");
  }

  // Validasi Pesan
  if (!messageInput.value.trim()) {
    messageError.classList.remove("hidden");
    isValid = false;
  } else {
    messageError.classList.add("hidden");
  }

  if (!isValid) return;

  // Tampilkan hasil
  const gender = [...genderInputs].find(input => input.checked).value;
  resultDiv.innerHTML = `
    <p><strong>Nama:</strong> ${nameInput.value}</p>
    <p><strong>Tanggal Lahir:</strong> ${dobInput.value}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${messageInput.value}</p>
  `;
  resultDiv.classList.remove("hidden");
});


const p = document.getElementById("currentDateTime");

  function updateDateTime() {
    const now = new Date();

    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    };

    // Akan otomatis sesuaikan timezone pengguna
    const formatted = now.toLocaleString(undefined, options);

    // Mendapatkan offset GMT
    const offset = -now.getTimezoneOffset() / 60; // jam
    const gmtSign = offset >= 0 ? "+" : "-";
    
    p.textContent = `${formatted} (GMT${gmtSign}${Math.abs(offset)})`;
  }

  updateDateTime();
  setInterval(updateDateTime, 1000);