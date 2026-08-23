// Carrega a página antes de executar o código.
document.addEventListener('DOMContentLoaded', () => {

    // Busca a lista de alunos na memória (localStorage).
    // JSON.parse transforma o texto guardado de volta em uma lista que o JavaScript consegue usar.
    // O || [] é uma segurança: se não houver nada guardado, ele retorna uma lista vazia.
    const getAlunos = () => JSON.parse(localStorage.getItem('alunos')) || [];
    
    // Pega uma lista de alunos, transforma em texto (JSON) e salva na memória do navegador.
    const setAlunos = (alunos) => localStorage.setItem('alunos', JSON.stringify(alunos));
    
    
    // É responsável por filtrar os elementos HTML dos alunos.
    // O 'filtro' é o texto da busca, que por padrão é vazio.
    const renderizarAlunos = (filtro = '') => {
        // Pega a lista mais recente de alunos da memória.
        const alunos = getAlunos();
        
        // Encontra o container no HTML onde a lista será desenhada.
        const listaContainer = document.getElementById('lista-alunos-agrupada');
        
        // Limpa o conteúdo atual do container para não duplicar itens ao redesenhar a lista.
        listaContainer.innerHTML = '';

        // Converte o termo de busca para minúsculas para uma pesquisa não sensível a maiúsculas.
        const filtroLowerCase = filtro.toLowerCase();
        
        // Cria uma nova lista contendo apenas os alunos que correspondem ao filtro.
        const alunosFiltrados = alunos.filter(aluno =>
            aluno.nome.toLowerCase().includes(filtroLowerCase) || // Busca pelo nome
            aluno.matricula.includes(filtroLowerCase)             // Ou pela matrícula
        );

        // Se nenhum aluno for encontrado, exibe uma mensagem amigável e encerra a função.
        if (alunosFiltrados.length === 0) {
            listaContainer.innerHTML = '<p style="text-align: center; padding: 20px;">Nenhum aluno cadastrado ou encontrado.</p>';
            return;
        }
        
        // Agrupa os alunos por semestre, criando um objeto onde cada chave é um semestre.
        const alunosAgrupados = alunosFiltrados.reduce((acc, aluno) => {
            const semestre = aluno.semestreEntrada;
            if (!acc[semestre]) acc[semestre] = []; // Se o grupo do semestre não existe, cria um.
            acc[semestre].push(aluno); // Adiciona o aluno ao seu grupo correspondente.
            return acc;
        }, {});
        
        // Pega os nomes dos semestres e os ordena do mais recente para o mais antigo.
        const semestresOrdenados = Object.keys(alunosAgrupados).sort((a, b) => b.localeCompare(a));

        // Para cada semestre, cria a sua seção visual na página.
        semestresOrdenados.forEach(semestre => {
            // Cria o elemento <div> para o grupo do semestre.
            const grupoDiv = document.createElement('div');
            grupoDiv.className = 'grupo-semestre';
            grupoDiv.innerHTML = `<h3 class="grupo-semestre__titulo">Semestre de Entrada: ${semestre}</h3>`;
            
            // Ordena os alunos dentro do grupo atual em ordem alfabética.
            const alunosOrdenadosPorNome = alunosAgrupados[semestre].sort((a, b) => a.nome.localeCompare(b.nome));

            // Para cada aluno no grupo, cria o seu "card" de exibição.
            alunosOrdenadosPorNome.forEach(aluno => {
                const alunoDiv = document.createElement('div');
                alunoDiv.className = 'item-aluno';
                
                // Constrói o HTML do card com os dados do aluno e os botões de ação.
                alunoDiv.innerHTML = `
                    <a href="perfil.html?id=${aluno.id}" class="item-aluno__link">
                        <div class="item-aluno__dados">
                            <span>${aluno.nome}</span>
                            <span class="item-aluno__matricula">Matrícula: ${aluno.matricula}</span>
                        </div>
                    </a>
                    <div class="item-aluno__acoes">
                        <a href="cadastro.html?editId=${aluno.id}" class="btn btn-secundario">Editar</a>
                        <button class="btn btn-deletar" data-id="${aluno.id}">Excluir</button>
                    </div>
                `;
                // Adiciona o card do aluno ao seu respectivo grupo de semestre.
                grupoDiv.appendChild(alunoDiv);
            });
            // Adiciona o grupo completo do semestre na página.
            listaContainer.appendChild(grupoDiv);
        });
    };

    // Executa a função pela primeira vez para exibir a lista inicial quando a página carrega.
    renderizarAlunos();

    // Adiciona um escutador na barra de pesquisa para criar o efeito de busca em tempo real.
    document.getElementById('campo-pesquisa').addEventListener('input', (e) => {
        renderizarAlunos(e.target.value);
    });

    // Adiciona um escutador na lista inteira para gerenciar os cliques de exclusão.
    // técnica de delegação de Eventos que adciona um escutador para toda a lista de alunos
    // assim nao precissamos adicionar um evento para cada botao de excluir individualmente
    document.getElementById('lista-alunos-agrupada').addEventListener('click', (e) => {
        // Verifica se o clique foi  em um botão de excluir.
        if (e.target.classList.contains('btn-deletar')) {
            // Pega o ID do aluno guardado no atributo 'data-id' do botão.
            const alunoId = e.target.dataset.id;
            
            // Pede a confirmação do usuário antes de realizar a exclusão.
            if (confirm('Tem certeza de que deseja excluir este aluno?')) {
                // Busca a lista atual de alunos.
                let alunos = getAlunos();
                // Cria uma nova lista, mantendo apenas os alunos com ID diferente do que será excluído.
                alunos = alunos.filter(aluno => aluno.id !== alunoId);
                // Salva a nova lista (sem o aluno excluído) de volta na memória.
                setAlunos(alunos);
                
                // Redesenha a lista para que a mudança apareça na tela imediatamente.
                renderizarAlunos(document.getElementById('campo-pesquisa').value);
            }
        }
    });
});
