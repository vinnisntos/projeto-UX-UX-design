// Captura o formulário pelo ID
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o recarregamento da página

    // Captura os dados (útil para quando integrarmos o LocalStorage)
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    console.log("Tentativa de login:", email);

    // Simulação de login bem-sucedido
    alert("Login realizado com sucesso!");
    window.location.href = "dashboard.html";
});