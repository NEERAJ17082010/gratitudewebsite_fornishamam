// Add subtle animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    
    setTimeout(() => {
        card.style.opacity = '1';
    }, 100);
});

// Add floating stars effect on click
document.addEventListener('click', function(e) {
    createStar(e.clientX, e.clientY);
});

function createStar(x, y) {
    const star = document.createElement('div');
    star.innerHTML = '⭐';
    star.style.position = 'fixed';
    star.style.left = x + 'px';
    star.style.top = y + 'px';
    star.style.fontSize = '20px';
    star.style.pointerEvents = 'none';
    star.style.animation = 'floatUp 1s ease-out forwards';
    star.style.zIndex = '1000';
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, 1000);
}

// Add floatUp animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

