const API_URL = "https://jsonplaceholder.typicode.com/users";
const QUANTIDADE_EXIBIDA = 4;

function criarCardCliente(usuario) {
    const card = document.createElement("article");
    card.className = "card cliente-card";

    const nome = document.createElement("h3");
    nome.textContent = usuario.name;

    const empresa = document.createElement("p");
    empresa.textContent = usuario.company?.name
        ? `Cliente / ${usuario.company.name}`
        : "Cliente aprovado";

    card.append(nome, empresa);
    return card;
}

export async function carregarClientes({ statusEl, listaEl }) {
    if (!statusEl || !listaEl) return;

    statusEl.textContent = "Buscando clientes...";
    statusEl.classList.remove("erro");
    listaEl.innerHTML = "";

    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const usuarios = await resposta.json();
        const selecionados = usuarios.slice(0, QUANTIDADE_EXIBIDA);

        if (selecionados.length === 0) {
            throw new Error("Nenhum cliente retornado.");
        }

        const fragmento = document.createDocumentFragment();
        selecionados.forEach((usuario) => {
            fragmento.appendChild(criarCardCliente(usuario));
        });

        listaEl.appendChild(fragmento);
        statusEl.textContent = "";
    } catch {
        statusEl.textContent =
            "Não foi possível carregar quem já confia em nós no momento. Verifique sua conexão e tente novamente mais tarde.";
        statusEl.classList.add("erro");
    }
}