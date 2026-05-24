function showResult(form, message){
  const box = form.querySelector('.result-box');
  if(box){ box.textContent = message; box.style.display = 'block'; }
  else alert(message);
}

function getLoggedInUser(){
  return localStorage.getItem('petcareLoggedInEmail');
}

function setLoggedInUser(email){
  localStorage.setItem('petcareLoggedInEmail', email);
}

function logoutUser(){
  localStorage.removeItem('petcareLoggedInEmail');
  updateLoginStatus();
}

function updateLoginStatus(){
  const statusBox = document.querySelector('[data-login-status]');
  const loginForm = document.querySelector('.login-form');
  const createLink = document.querySelector('.create-account-link');
  const userEmail = getLoggedInUser();

  if(!statusBox){ return; }

  if(userEmail){
    statusBox.innerHTML = 'You are already logged in as <b>' + userEmail + '</b>.<br>No need to login again on this browser.<button type="button" class="logout-btn" onclick="logoutUser()">Logout</button>';
    if(loginForm){ loginForm.style.display = 'none'; }
    if(createLink){ createLink.style.display = 'none'; }
  }else{
    statusBox.textContent = 'You are not logged in. Login below or create a new account.';
    if(loginForm){ loginForm.style.display = 'block'; }
    if(createLink){ createLink.style.display = 'block'; }
  }
}

document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const action = form.dataset.action || 'Request';

    if(action === 'Login'){
      const email = form.querySelector('input[name="email"]').value.trim();
      setLoggedInUser(email);
      form.reset();
      updateLoginStatus();
      return;
    }

    if(action === 'CreateAccount'){
      const email = form.querySelector('input[name="email"]').value.trim();
      const password = form.querySelector('input[name="password"]').value;
      const phone = form.querySelector('input[name="phone"]').value.trim();
      const account = { email: email, password: password, phone: phone };
      localStorage.setItem('petcareAccount', JSON.stringify(account));
      setLoggedInUser(email);
      showResult(form, 'Account created successfully.');
      return;
    }

    showResult(form, action + ' submitted successfully! PetCare+ will contact you soon.');
  });
});

function updateFeeder(){
  const level = document.getElementById('foodLevel');
  const grams = document.getElementById('grams');
  if(level && grams){ grams.textContent = level.value + '%'; }
}

updateLoginStatus();
