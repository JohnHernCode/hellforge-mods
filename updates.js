'use strict';
const get = id => document.getElementById(id);
const choices = [...get('choices').querySelectorAll('input')];
const selected = new URLSearchParams(location.search).get('mod');
for (const box of choices) {
  box.checked = box.value === selected;
  box.onchange = () => { get('all').checked = false; };
}
get('all').onchange = () => { for (const box of choices) box.checked = false; };
const link = location.hash.match(/^#(confirm|stop)=([0-9a-f]{32,128})$/i);
const form = get(link ? 'manage' : 'signup');
const button = form.querySelector('button');
const result = form.querySelector('output');
if (link) {
  history.replaceState(null, '', location.pathname);
  get('signup').hidden = true;
  form.hidden = false;
  button.textContent = link[1] === 'stop' ? 'Unsubscribe from all alerts' : 'Confirm my choices';
  get('intro').textContent = link[1] === 'stop' ? 'Stop all mod update emails for this address?' : 'Confirm your email to start receiving the updates you selected.';
}
form.onsubmit = async event => {
  event.preventDefault();
  const mods = get('all').checked ? ['all'] : choices.filter(box => box.checked).map(box => box.value);
  if (!link && !mods.length) { result.textContent = 'Select at least one mod or choose All mods.'; return; }
  if (!link && !/^[a-z0-9._%+-]+@[a-z0-9.-]+[.][a-z]{2,63}$/i.test(get('address').value.trim())) {result.textContent = 'Check your email address.'; return;}
  button.disabled = true;
  result.textContent = 'Working…';
  try {
    const response = await fetch('https://workflows.codereadme.com/webhook/wc-mods-' + (link ? 'manage' : 'subscribe') + '-v1', {
      method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit',
      body:JSON.stringify(link ? {action:link[1],token:link[2]} : {email:get('address').value, mods, website:get('website').value})
    });
    if (!response.ok || (link && !(await response.json()).ok)) throw Error();
    result.textContent = !link ? 'Check your inbox and spam folder. Confirm within 24 hours. We send at most one confirmation per address per hour.' :
      link[1] === 'stop' ? 'Unsubscribed. You will no longer receive mod updates.' : 'Confirmed! You’ll get an email when a new version drops.';
  } catch {
    result.textContent = link ? 'Unable to apply this link. It may be expired or already used. Try again or request a fresh confirmation.' : 'Could not reach WriteCode. Please try again later.';
    button.disabled = false;
  }
};

