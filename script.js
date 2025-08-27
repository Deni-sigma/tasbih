let count = 0;
const maxCount = 100;

const counterDisplay = document.getElementById('counter');
const btnReset = document.getElementById('btn-reset');

function updateCounter() {
  if (count < maxCount) {
    count++;
    counterDisplay.textContent = count;

    // Animasi klik
    counterDisplay.classList.add('clicked');
    setTimeout(() => counterDisplay.classList.remove('clicked'), 100);

    // Tambahan opsional: alert saat tepat 100
    if (count === maxCount) {
      alert("Alhamdulillah, sudah mencapai 100!");
    }
  }
}

document.body.addEventListener('click', (e) => {
  if (e.target.id !== 'btn-reset') {
    updateCounter();
  }
});

btnReset.addEventListener('click', (e) => {
  e.stopPropagation();
  count = 0;
  counterDisplay.textContent = count;
});
