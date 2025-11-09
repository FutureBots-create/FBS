function flipCoin() {
  const coin = document.querySelector('.coin');
  const result = document.getElementById('result');

  coin.style.transform = 'rotateY(1800deg)'; // эффект вращения
  result.textContent = '';

  setTimeout(() => {
    coin.style.transform = 'rotateY(0deg)';
    result.textContent = 'Орёл — миримся 🤝';
  }, 2000);
}