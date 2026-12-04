const profiles = {
  guest: 'Guest',
  avery: 'Avery Morgan',
  jordan: 'Jordan Reed',
  casey: 'Casey Parker'
};
const key = 'globaltrust-fictional-profile';
const signup = document.getElementById('signup');
const login = document.getElementById('login');
const status = document.getElementById('access-status');

if (signup) {
  const alias = document.getElementById('alias');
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
  const select = document.getElementById('profile');
  if (saved && saved !== 'guest' && Object.hasOwn(profiles, saved)) {
    select.add(new Option(profiles[saved], saved, true, true));
  }
  const account = document.getElementById('account');
  login.addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('profile-name').textContent = 'Welcome, ' + (select.value === saved ? profiles[saved] : profiles.guest);
    login.hidden = true;
    account.hidden = false;
    document.getElementById('sign-out').focus();
  });
  document.getElementById('sign-out').addEventListener('click', () => {
    account.hidden = true;
    login.hidden = false;
    select.focus();
  });
}
