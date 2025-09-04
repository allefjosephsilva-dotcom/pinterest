const modoDonoBtn = document.getElementById('modo-dono-btn');
const painelDono = document.getElementById('painel-dono');
const galeria = document.getElementById('galeria');
const uploadFoto = document.getElementById('upload-foto');
const tituloFoto = document.getElementById('titulo-foto');
const descricaoFoto = document.getElementById('descricao-foto');
const categoriaFoto = document.getElementById('categoria-foto');
const adicionarFotoBtn = document.getElementById('adicionar-foto-btn');
const filtroCategoria = document.getElementById('filtro-categoria');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescricao = document.getElementById('modal-descricao');
const fecharModal = document.getElementById('fechar-modal');
const baixarBtn = document.getElementById('baixar-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let fotos = JSON.parse(localStorage.getItem('fotos')) || [];
let categorias = [];
let currentIndex = 0;

// Fotos iniciais
if (!localStorage.getItem('fotos')) {
  const fotosIniciais = [
    { src: 'assets/amanhecer1.jpg', titulo: 'Cidade ao Amanhecer 1', descricao: 'Uma vista impressionante de uma cidade ao amanhecer, com cores vibrantes no céu.', categoria: 'Cidade' },
    { src: 'assets/amanhecer2.jpg', titulo: 'Cidade ao Amanhecer 2', descricao: 'Foto de uma cidade com céu iluminado ao amanhecer, criando um contraste marcante.', categoria: 'Cidade' },
    { src: 'assets/amanhecer3.jpg', titulo: 'Cidade ao Amanhecer 3', descricao: 'Vista panorâmica de Vladivostok ao amanhecer, com o céu colorido e a cidade ao fundo.', categoria: 'Cidade' }
  ];
  localStorage.setItem('fotos', JSON.stringify(fotosIniciais));
  fotos = fotosIniciais;
}

modoDonoBtn.addEventListener('click', () => painelDono.classList.toggle('hidden'));

function renderGaleria() {
  galeria.innerHTML = '';
  categorias = ['todas'];
  fotos.forEach((foto, index) => {
    if(!categorias.includes(foto.categoria)) categorias.push(foto.categoria);
    if(filtroCategoria.value !== 'todas' && filtroCategoria.value !== foto.categoria) return;
    const item = document.createElement('div');
    item.classList.add('grid-item');
    item.innerHTML = `<img src='${foto.src}' alt='${foto.titulo}'><div class='info'><h3>${foto.titulo}</h3><p>${foto.descricao}</p><p class='categoria'>${foto.categoria}</p></div>`;
    item.querySelector('img').addEventListener('click', () => openModal(index));
    galeria.appendChild(item);
  });
  atualizarFiltro();
}

function atualizarFiltro() {
  filtroCategoria.innerHTML = '';
  categorias.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    filtroCategoria.appendChild(option);
  });
}

filtroCategoria.addEventListener('change', renderGaleria);

adicionarFotoBtn.addEventListener('click', () => {
  const file = uploadFoto.files[0];
  if (!file) return alert('Selecione uma imagem!');
  const reader = new FileReader();
  reader.onload = e => {
    fotos.push({ src: e.target.result, titulo: tituloFoto.value || 'Sem título', descricao: descricaoFoto.value || '', categoria: categoriaFoto.value || 'Sem categoria' });
    localStorage.setItem('fotos', JSON.stringify(fotos));
    renderGaleria();
    uploadFoto.value = '';
    tituloFoto.value = '';
    descricaoFoto.value = '';
    categoriaFoto.value = '';
  };
  reader.readAsDataURL(file);
});

function openModal(index){
  currentIndex = index;
  modal.classList.remove('hidden');
  updateModal();
}

function updateModal(){
  const foto = fotos[currentIndex];
  modalImg.src = foto.src;
  modalTitulo.textContent = foto.titulo;
  modalDescricao.textContent = foto.descricao;
}

fecharModal.addEventListener('click', ()=> modal.classList.add('hidden'));
baixarBtn.addEventListener('click', ()=> {
  const a = document.createElement('a');
  a.href = fotos[currentIndex].src;
  a.download = fotos[currentIndex].titulo;
  a.click();
});

prevBtn.addEventListener('click', ()=> {
  currentIndex = (currentIndex - 1 + fotos.length) % fotos.length;
  updateModal();
});

nextBtn.addEventListener('click', ()=> {
  currentIndex = (currentIndex + 1) % fotos.length;
  updateModal();
});

renderGaleria();