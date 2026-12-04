const profiles = { avery: 'Avery Morgan', jordan: 'Jordan Reed', casey: 'Casey Parker' };
const key = 'globaltrust-fictional-profile';
const signup = document.getElementById('signup');
const login = document.getElementById('login');
const status = document.getElementById('access-status');
let profile;
try { profile = localStorage.getItem(key); } catch {}

if (signup) {
  signup.addEventListener('submit', event => {
    event.preventDefault();
    const alias = document.getElementById('alias').value;
    if (!Object.hasOwn(profiles, alias)) return;
    try { localStorage.setItem(key, alias); }
    catch { status.textContent = 'This browser could not save your profile.'; return; }
    location.assign('./login.html');
  });
} else {
  const select = document.getElementById('profile');
  const account = document.getElementById('account');
  if (Object.hasOwn(profiles, profile)) {
    select.add(new Option(profiles[profile], profile, true, true));
  }
  login.addEventListener('submit', event => {
    event.preventDefault();
    const name = select.value === 'guest' ? 'Sample guest' : profiles[profile];
    document.getElementById('profile-name').textContent = name + ' · Sample accounts';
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
