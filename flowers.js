// Sistema de flores estéticas al hacer clic en pantalla
const diseñosFlores = [
    `<svg viewBox="0 0 100 100" width="50" height="50"><circle cx="50" cy="50" r="15" fill="none" stroke="#6b584c" stroke-width="2"/><circle cx="50" cy="50" r="4" fill="#e6b8a2"/></svg>`,
    `<svg viewBox="0 0 100 100" width="60" height="60"><path d="M50,50 Q25,25 50,0 Q75,25 50,50" fill="none" stroke="#6b584c" stroke-width="2"/><circle cx="50" cy="50" r="3" fill="#6b584c"/></svg>`
];

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('.sobre-corazon') || e.target.closest('.corazon-interactivo-grande') || e.target.closest('.panel-modal')) return;

    const contenedorBrote = document.createElement('div');
    contenedorBrote.classList.add('brote-clic');
    contenedorBrote.innerHTML = diseñosFlores[Math.floor(Math.random() * diseñosFlores.length)];
    contenedorBrote.style.position = 'fixed';
    contenedorBrote.style.left = e.clientX + 'px';
    contenedorBrote.style.top = e.clientY + 'px';
    contenedorBrote.style.pointerEvents = 'none';
    contenedorBrote.style.zIndex = '9999';
    contenedorBrote.style.transform = 'translate(-50%, -50%)';
    contenedorBrote.style.animation = 'broteAparecer 2s ease-out forwards';

    document.body.appendChild(contenedorBrote);

    setTimeout(() => {
        contenedorBrote.remove();
    }, 2000);
});
