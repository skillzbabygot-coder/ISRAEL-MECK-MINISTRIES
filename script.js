// ===============================
// ISRAEL MECK MINISTRIES
// script.js
// ===============================

// Elements
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// ===============================
// TAB SWITCHING
// ===============================

if (loginTab && registerTab) {

  loginTab.addEventListener('click', () => {

    loginTab.classList.add('active');
    registerTab.classList.remove('active');

    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');

  });

  registerTab.addEventListener('click', () => {

    registerTab.classList.add('active');
    loginTab.classList.remove('active');

    registerForm.classList.remove('hidden');
    loginForm.classList.add('hidden');

  });

}

// ===============================
// LOGIN
// ===============================

function submitLogin() {

  const email =
    document.getElementById('loginEmail').value.trim();

  const password =
    document.getElementById('loginPassword').value.trim();

  if (!email || !password) {

    alert(
      'Please enter your email and password.'
    );

    return;

  }

  alert(
    'Login functionality will be connected to the ministry database soon.'
  );

}

// ===============================
// REGISTRATION
// ===============================

function submitRegistration() {

  const name =
    document.getElementById('registerName').value.trim();

  const email =
    document.getElementById('registerEmail').value.trim();

  const phone =
    document.getElementById('registerPhone').value.trim();

  if (!name || !email || !phone) {

    alert(
      'Please provide your name, email, and phone number.'
    );

    return;

  }

  // Save locally in browser

  const member = {

    name: name,
    email: email,
    phone: phone,
    registeredOn: new Date().toLocaleString()

  };

  let members =
    JSON.parse(
      localStorage.getItem('imm_members')
    ) || [];

  members.push(member);

  localStorage.setItem(
    'imm_members',
    JSON.stringify(members)
  );

  alert(
    `Thank you, ${name}.

Your registration has been received.

Welcome to Israel Meck Ministries.

Psalm 36:9
"For with thee is the fountain of life: in thy light shall we see light."`
  );

  document.getElementById('registerName').value = '';
  document.getElementById('registerEmail').value = '';
  document.getElementById('registerPhone').value = '';

}

// ===============================
// VIEW REGISTERED MEMBERS
// (For testing purposes)
// ===============================

function viewMembers() {

  const members =
    JSON.parse(
      localStorage.getItem('imm_members')
    ) || [];

  console.log(
    'Israel Meck Ministries Members:',
    members
  );

}