// JavaScript mínimo - apenas para informações complementares
document.addEventListener('DOMContentLoaded', () => {
    // Conta quantos projetos estão na página
    const projetos = document.querySelectorAll('.project-card');
    console.log(`Total de projetos: ${projetos.length}`);
    
    // Adiciona um pequeno efeito visual nos cards (opcional)
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Não faz nada se clicou no link
            if (e.target.tagName === 'A') return;
        });
    });
});