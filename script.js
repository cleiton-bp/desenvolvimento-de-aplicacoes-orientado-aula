const root = document.getElementById("root");

const listaPessoas = ["pessoa 1", "pessoa 2", "pessoa 3"];

root.innerHTML = `
    <h1>Lista de Pessoas</h1>

    <ul>
        ${listaPessoas.map((pessoa) => `<li>${pessoa}</li>`).join("")}
    </ul>
`;
