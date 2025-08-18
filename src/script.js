const routes = {
  home: {
    title: "Home",
    content: `
            <div class="bg-white rounded-xl shadow-lg p-6 text-center">
              <h1 class="text-4xl font-extrabold text-gray-900 mb-4">Bem-vindo à Home</h1>
              <p class="text-gray-600">
                Este é um exemplo de página inicial.
              </p>
            </div>
          `,
  },
  about: {
    title: "About",
    content: `
            <div class="bg-white rounded-xl shadow-lg p-6 text-center">
              <h1 class="text-4xl font-extrabold text-gray-900 mb-4">Sobre Nós</h1>
              <p class="text-gray-600">
                Somos uma empresa dedicada a criar soluções incríveis.
              </p>
            </div>
          `,
  },
  contact: {
    title: "Contact",
    content: `
            <div class="bg-white rounded-xl shadow-lg p-6 text-center">
              <h1 class="text-4xl font-extrabold text-gray-900 mb-4">Contato</h1>
              <p class="text-gray-600">
                Entre em contato conosco através do e-mail: contato@exemplo.com.
              </p>
            </div>
          `,
  },
};

// Função para criar e renderizar o cabeçalho
const renderHeader = () => {
  const headerElement = document.createElement("header");
  headerElement.className =
    "bg-gray-700 text-white rounded-sm p-4 shadow-md flex justify-between items-top mb-2";

  headerElement.innerHTML = `
          <div class="text-xl font-bold">logo</div>
          <nav>
            <ul class="flex space-x-4">
              <li><a href="#home" class="hover:text-gray-400 transition-colors duration-200">Home</a></li>
              <li><a href="#about" class="hover:text-gray-400 transition-colors duration-200">About</a></li>
              <li><a href="#contact" class="hover:text-gray-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </nav>
        `;
  return headerElement;
};

// Função para renderizar o conteúdo da página com base na rota
const renderContent = (route) => {
  const root = document.getElementById("root");
  if (!root) return;

  const { content, title } = routes[route] || routes.home;

  // Limpa o conteúdo existente, mantendo o cabeçalho
  const contentContainer = document.querySelector("#root > .content-container");
  if (contentContainer) {
    contentContainer.innerHTML = content;
  } else {
    const newContentContainer = document.createElement("div");
    newContentContainer.className = "content-container";
    newContentContainer.innerHTML = content;
    root.appendChild(newContentContainer);
  }

  document.title = "Minha Aplicação | " + title;
};

// Função principal que inicializa a aplicação
const init = () => {
  const root = document.getElementById("root");
  if (!root) return;

  // Adiciona o cabeçalho uma única vez
  root.appendChild(renderHeader());

  // Adiciona um listener para o evento hashchange
  window.addEventListener("hashchange", () => {
    const route = window.location.hash.slice(1) || "home";
    renderContent(route);
  });

  // Renderiza a página inicial na primeira carga
  const initialRoute = window.location.hash.slice(1) || "home";
  renderContent(initialRoute);
};

// Executa a função de inicialização quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", init);
