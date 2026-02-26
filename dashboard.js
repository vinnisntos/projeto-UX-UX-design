document.addEventListener('DOMContentLoaded', () => {
    // 1. Tenta recuperar os dados do "nosso DB"
    const dadosSalvos = localStorage.getItem('usuarioDB');

    if (dadosSalvos) {
        const usuario = JSON.parse(dadosSalvos);
        // 2. Troca o "Usuário" pelo nome real de quem cadastrou
        document.getElementById('userName').textContent = usuario.nome;
    } else {
        // 3. Se alguém tentar acessar o link direto sem logar, ele expulsa pro login
        alert("Acesso negado! Faça login primeiro.");
        window.location.href = "index.html";
    }
});

// 4. Lógica do botão Sair
document.getElementById('btnLogout').addEventListener('click', () => {
    // Aqui você pode decidir se limpa o "DB" ou só volta pro login
    // Se quiser deslogar de verdade: localStorage.removeItem('usuarioDB');
    window.location.href = "index.html";
});