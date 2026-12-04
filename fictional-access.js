const profiles = {
  guest: { name: 'Guest', email: 'guest@example.test' },
  avery: { name: 'Avery Morgan', email: 'avery.morgan@example.test' },
  jordan: { name: 'Jordan Reed', email: 'jordan.reed@example.test' },
  casey: { name: 'Casey Parker', email: 'casey.parker@example.test' }
};
const key = 'globaltrust-fictional-profile';
const signup = document.getElementById('signup');
const login = document.getElementById('login');
const email = document.getElementById('access-email');
const status = document.getElementById('access-status');

if (signup) {
  const alias = document.getElementById('alias');
  const updateEmail = () => {
    email.value = Object.hasOwn(profiles, alias.value) ? profiles[alias.value].email : '';
  };
  alias.addEventListener('change', updateEmail);
  updateEmail();
  signup.addEventListener('submit', event => {
    event.preventDefault();
    if (!Object.hasOwn(profiles, alias.value) || alias.value === 'guest') return;
    try { localStorage.setItem(key, alias.value); }
    catch { status.textContent = 'This browser could not save your profile.'; return; }
    location.assign('./login.html');
  });
} else {
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  const profile = Object.hasOwn(profiles, saved) ? profiles[saved] : profiles.guest;
  const account = document.getElementById('account');
  email.value = profile.email;
  login.addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('profile-name').textContent = 'Welcome, ' + profile.name;
    login.hidden = true;
    account.hidden = false;
    document.getElementById('sign-out').focus();
  });
  document.getElementById('sign-out').addEventListener('click', () => {
    account.hidden = true;
    login.hidden = false;
    email.focus();
  });
}
