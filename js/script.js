// Espera o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnCadastrar");

  btn.addEventListener("click", () => {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    // Criar objeto com os dados do usuário
    const usuario = {
      nome,
      email,
      senha
    };

    // Verificar se já tem usuários cadastrados
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verifica se o e-mail já foi cadastrado
    const emailExiste = usuarios.some(user => user.email === email);
    if (emailExiste) {
      alert("Este e-mail já está cadastrado.");
      return;
    }

    // Adiciona o novo usuário
    usuarios.push(usuario);

    // Salva no localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");

    // Redireciona para login
    window.location.href = "Login.html";
  });
});
