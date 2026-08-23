// Carrega a página antes de executar o código.
document.addEventListener('DOMContentLoaded', () => {

    // Busca a lista de alunos na memória (localStorage).
    // JSON.parse transforma o texto guardado de volta em uma lista que o JavaScript consegue usar.
    // O || [] é uma segurança: se não houver nada guardado, ele retorna uma lista vazia.
    const getAlunos = () => JSON.parse(localStorage.getItem('alunos')) || [];

    // Pega uma lista de alunos, transforma em texto JSON e salva na memória do navegador.
    const setAlunos = (alunos) => localStorage.setItem('alunos', JSON.stringify(alunos));
    
    // Lê a URL da página atual para descobrir o ID do aluno que esta sendo exibido.
    const getAlunoIdFromUrl = () => new URLSearchParams(window.location.search).get('id');

    // Exibição dos dados no perfil.
    const carregarPerfil = () => {
        // Descobre qual perfil de aluno devemos mostrar, usando a função "detetive" de URL.
        const alunoId = getAlunoIdFromUrl();

        //se não há um ID na URL, avisa o usuário e volta para a página inicial.
        if (!alunoId) {
            alert('ID do aluno não encontrado na URL. Voltando para a lista.');
            window.location.href = 'index.html';
            return; // Interrompe a função aqui.
        }
        
        // Procura na lista de alunos até encontrar aquele com o ID correto.
        const aluno = getAlunos().find(a => a.id === alunoId);

        //se o aluno com aquele ID não existe, avisa o usuário e volta.
        if (!aluno) {
            alert('Aluno não encontrado. Voltando para a lista.');
            window.location.href = 'index.html';
            return; // Interrompe a função aqui.
        }
 
        // Usa o ID de cada elemento no HTML para preencher com a informação do aluno.
        document.getElementById('foto-aluno').src = aluno.fotoUrl || 'https://placehold.co/150x150/edeafd/6a5acd?text=Foto';
        document.getElementById('nome-aluno').textContent = aluno.nome;
        document.getElementById('matricula-aluno').textContent = aluno.matricula;
        document.getElementById('curso-aluno').textContent = aluno.curso;
        document.getElementById('semestre-aluno').textContent = aluno.semestreEntrada;
        document.getElementById('email-aluno').textContent = aluno.email;
        document.getElementById('nascimento-aluno').textContent = new Date(aluno.anoNascimento).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
        document.getElementById('estadocivil-aluno').textContent = aluno.estadoCivil;
        document.getElementById('endereco-aluno').textContent = `${aluno.rua}, ${aluno.numero} - ${aluno.bairro}, ${aluno.cidade}/${aluno.estado}`;
        document.getElementById('status-aluno').textContent = aluno.status;
        
        // Prepara o link do botão Editar Dados, inserindo o ID do aluno na URL.
        document.getElementById('btn-alterar-dados').href = `cadastro.html?editId=${aluno.id}`;

        
        // Adiciona um escutador na lista inteira para gerenciar os cliques de exclusão..
        document.getElementById('btn-excluir').addEventListener('click', () => {
            // Pede a confirmação do usuário antes de realizar a exclusão.
            if (confirm('Tem certeza de que deseja EXCLUIR este aluno? Esta ação não pode ser desfeita.')) {
                // busca a lista atual de alunos.
                let alunos = getAlunos();
                // Cria uma nova lista, Mantendo apenas os alunos com id diferente do que queremos apagar.
                const novosAlunos = alunos.filter(a => a.id !== alunoId);
                
                // Salva a nova lista de volta na memória do navegador.
                setAlunos(novosAlunos);
                
                // Avisa o usuário que a operação foi um sucesso.
                alert('Aluno excluído com sucesso.');
                // Redireciona o usuário de volta para a página da lista
                window.location.href = 'index.html';
            }
        });
    };


    // executa a função principal para montar a página.
    carregarPerfil();
});
