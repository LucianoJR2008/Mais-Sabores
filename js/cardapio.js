   const imagem = localStorage.getItem("imagem");
    if (imagem) {
      document.getElementById("mostrarImagem").src = imagem;
    } else {
      document.body.innerHTML += "<p>Nenhuma imagem foi selecionada.</p>";
    }

  