// Seleciona todos os itens do container
const items = document.querySelectorAll('.container__item');

// Adiciona evento de clique em cada item
items.forEach(item => {
  item.addEventListener('click', () => {
    // Se o item tiver o modificador "disabled", não faz nada
    if (item.classList.contains('container__item--disabled')) {
      alert('Este item está desativado!');
      return;
    }

    // Caso contrário, mostra o número clicado
    alert(`Você clicou no item ${item.textContent}`);
  });
});
