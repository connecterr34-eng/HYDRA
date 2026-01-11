const button = document.querySelector('.my-button');

button.addEventListener('click', () => {
    alert('Ура! Ты нажал на кнопку! 🎉');
    document.body.style.backgroundColor = '#ec4899'; // Цвет фона изменится на розовый
});