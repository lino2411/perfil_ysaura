// ===================================
// ANIMACIÓN DE ENTRADA PARA INDEX
// ===================================

window.addEventListener('load', () => {
    const tarjeta = document.querySelector('.tarjeta-contador');
    
    if (tarjeta) {
        tarjeta.style.opacity = '0';
        tarjeta.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            tarjeta.style.transition = 'all 0.6s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
        }, 100);
        
        // Efecto parallax 3D para la tarjeta
        document.addEventListener('mousemove', (e) => {
            const rect = tarjeta.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;
            
            if (e.target.closest('.tarjeta-contador')) {
                tarjeta.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            }
        });
        
        tarjeta.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    }
});

// ===================================
// SMOOTH SCROLL PARA PERFIL
// ===================================

const perfilContenido = document.querySelector('.perfil-contenido');
if (perfilContenido) {
    perfilContenido.style.scrollBehavior = 'smooth';
}

// ===================================
// ANIMACIÓN DE LAS TARJETAS AL SCROLL
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.servicio-card, .stat-card, .cert-item, .formacion-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===================================
// FUNCIONALIDAD BOTÓN CERRAR PERFIL
// ===================================

const btnCerrarPerfil = document.querySelector('.btn-cerrar-perfil');

if (btnCerrarPerfil) {
    btnCerrarPerfil.addEventListener('click', () => {
        // Opción 1: Volver a la página anterior en el historial.
        window.history.back();
        // Opción 2: Redirigir explícitamente a index.html (puedes usar esta si prefieres).
        // window.location.href = 'index.html';
    });
}
