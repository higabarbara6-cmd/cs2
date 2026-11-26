const modal = document.getElementById('pixModal');
const modalTitle = document.getElementById('modalTitle'); // Corrigido: batendo com o id="modalTitle" do HTML
const modalPrice = document.getElementById('modalPrice'); // Corrigido: batendo com o id="modalPrice" do HTML
const modalImg = document.getElementById('modalImg');
const modalQr = document.getElementById('modalQr');
const copySuccess = document.getElementById('copySuccess');
const pixInput = document.getElementById('pixInput');

const CHAVE_PIX = "casamento.yasmimevitor@gmail.com";

function openPix(nome, preco, imgUrl) {
  modalTitle.innerText = nome;
  modalPrice.innerText = preco;
  modalImg.src = imgUrl;
  pixInput.value = CHAVE_PIX;
  copySuccess.style.display = 'none';

  modalQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(CHAVE_PIX)}`;
  modal.classList.add('active');
}

function closePix() {
  modal.classList.remove('active');
}

function copyPixCode() {
  pixInput.select();
  pixInput.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(pixInput.value).then(() => {
    copySuccess.style.display = 'block';
    setTimeout(() => {
      copySuccess.style.display = 'none';
    }, 3000);
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePix();
});