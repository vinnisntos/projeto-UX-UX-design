const recoveryForm = document.getElementById('recoveryForm');

recoveryForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;

    // Simulação de lógica de envio
    // Em um sistema real, aqui você faria uma chamada para a API
    alert(`Enviamos um link de recuperação para: ${email}.\nConfira sua caixa de entrada (e o spam)!`);

    // Após o alerta, mandamos ele de volta pro login
    window.location.href = "index.html";
});