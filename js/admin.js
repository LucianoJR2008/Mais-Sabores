const tabela = document.getElementById("corpoTabela");

// Buscar pedidos
async function carregarPedidos() {
  const resposta = await fetch("https://backend-mais-sabores.onrender.com/pedidos");
  const pedidos = await resposta.json();

  tabela.innerHTML = ""; // limpa a tabela

  pedidos.forEach((p) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.tamanho}</td>
      <td>${p.refrigerante}</td>
      <td>${p.borda}</td>
      <td>${p.tipo}</td>
      <td>${p.sabor1}</td>
      <td>${p.sabor2}</td>
      <td>${p.endereco}</td>
      <td>
        <button onclick="cancelarPedido(${p.id})">❌ Cancelar</button>
        <button onclick="aceitarPedido(${p.id})">✅ Pegar Pedido</button>
        <button onclick="enviarMensagem(${p.id})">💬 Mensagem</button>
      </td>
    `;

    tabela.appendChild(tr);
  });
}

// Função: cancelar pedido
async function cancelarPedido(id) {
  const msg = prompt("Digite a mensagem para o cliente explicando o cancelamento:");
  if (!msg) return alert("Cancelamento abortado.");

  await fetch(`https://backend-mais-sabores.onrender.com/pedidos/${id}/cancelar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mensagem: msg })
  });

  alert("Pedido cancelado e mensagem enviada!");
  carregarPedidos();
}

// Função: aceitar pedido
async function aceitarPedido(id) {
  const preco = prompt("Informe o preço total (R$):");
  const tempo = prompt("Informe o tempo de entrega (minutos):");

  if (!preco || !tempo) return alert("Preencha todos os campos!");

  await fetch(`https://backend-mais-sabores.onrender.com/pedidos/${id}/aceitar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ preco, tempo })
  });

  alert("Pedido aceito! Cliente será notificado.");
  carregarPedidos();
}

// Função: enviar mensagem simples
async function enviarMensagem(id) {
  const texto = prompt("Digite a mensagem para o cliente:");
  if (!texto) return;

  await fetch(`https://backend-mais-sabores.onrender.com/pedidos/${id}/mensagem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mensagem: texto })
  });

  alert("Mensagem enviada!");
}

carregarPedidos();



function salvarImagem() {
  const input = document.getElementById("upload");
  const file = input.files[0];

  if (!file) {
    alert("Selecione uma imagem primeiro!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    const base64 = e.target.result; // imagem em Base64
    localStorage.setItem("imagem", base64); // salva no localStorage
    alert("Imagem salva com sucesso!");
  };

  reader.readAsDataURL(file);
}
