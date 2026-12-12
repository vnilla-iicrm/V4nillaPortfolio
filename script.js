const TAG = 'v4nnilla.iicrm';
const toast = document.getElementById('toast');
let timer;

function say(message) {
  toast.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => {
    toast.textContent = '';
  }, 2400);
}

document.querySelectorAll('.copy').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(TAG);
      say('Discord tag copied');
    } catch {
      say('Couldn’t copy. My tag is ' + TAG);
    }
  });
});
