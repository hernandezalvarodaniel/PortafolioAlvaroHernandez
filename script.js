document.querySelectorAll('.tilted-card-figure').forEach(card => {
    const inner = card.querySelector('.tilted-card-inner');
    const caption = card.querySelector('.tilted-card-caption');

    const rotateAmplitude = parseFloat(card.dataset.rotate || 14);
    const scaleOnHover = parseFloat(card.dataset.scale || 1.1);

    let lastY = 0;

    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        const rotateX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
        const rotateY = (offsetX / (rect.width / 2)) * rotateAmplitude;

        inner.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${scaleOnHover})
    `;

        caption.style.left = `${e.clientX - rect.left + 10}px`;
        caption.style.top = `${e.clientY - rect.top + 10}px`;
        caption.style.opacity = 1;

        const velocityY = offsetY - lastY;
        caption.style.transform = `rotate(${-velocityY * 0.6}deg)`;
        lastY = offsetY;
    });

    card.addEventListener('mouseleave', () => {
        inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        caption.style.opacity = 0;
        caption.style.transform = 'rotate(0deg)';
    });
});
