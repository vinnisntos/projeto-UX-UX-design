const cadastroForm = document.getElementById('cadastroForm');

cadastroForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validação básica de segurança
    if (password !== confirmPassword) {
        alert("As senhas não coincidem! Digita com calma, fera.");
        return;
    }

    // Criando o objeto do usuário (o que você aprende em ADS sobre objetos)
    const novoUsuario = {
        nome: nome,
        email: email,
        password: password
    };

    // Salvando no LocalStorage (nosso "DB" temporário)
    localStorage.setItem('usuarioCadastrado', JSON.stringify(novoUsuario));

    alert(`Show, ${nome}! Cadastro feito. Agora é só logar.`);
    window.location.href = "index.html"; // Redireciona para o login
});