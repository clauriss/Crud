// Carrega a página antes de executar o código.
document.addEventListener('DOMContentLoaded', () => {

    // Guarda os elementos do formulário em variáveis para fácil acesso.
    const form = document.getElementById('formulario-aluno');
    const tituloFormulario = document.getElementById('titulo-formulario');
    const cepInput = document.getElementById('cep');

    // Recebe os dados e retorna um objeto de aluno completo.
    const alunoFactory = (dados) => {
        return {
            id: `aluno-${Date.now()}`, // Cria um ID único baseado no tempo atual.
            ...dados // Copia todos os dados do formulário para o novo objeto de aluno.
        };
    };
    // Busca a lista de alunos na memória e transforma o texto JSON em uma lista.
    const getAlunos = () => JSON.parse(localStorage.getItem('alunos')) || [];
    // Pega uma lista de alunos, transforma em texto JSON e salva na memória.
    const setAlunos = (alunos) => localStorage.setItem('alunos', JSON.stringify(alunos));

    // Esta função busca o endereço correspondente a um CEP usando uma API externa.
    const buscarCep = async (cep) => {
        // Limpa o CEP
        const cepLimpo = cep.replace(/\D/g, '');

        // Se o CEP limpo não tiver exatamente 8 dígitos, a função para aqui.
        if (cepLimpo.length !== 8) {
            return;
        }

        try {
            // 'fetch' busca as informações na internet. 'await' faz o código esperar pela resposta.
            const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            const data = await response.json();

            // Se a API da ViaCEP retornar uma propriedade "erro", significa que o CEP não foi encontrado.
            if (data.erro) {
                alert('CEP não encontrado. Por favor, verifique o número.');
                return;
            }

            // Preenche os campos de endereço no formulário com os dados recebidos da API.
            document.getElementById('rua').value = data.logradouro;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('cidade').value = data.localidade;
            document.getElementById('estado').value = data.uf;

            // Move o cursor do usuário para o campo "Número", que é o próximo a ser preenchido.
            document.getElementById('numero').focus();

        } catch (error) {
            // Se houver um erro de rede mostra um alerta e um log no console.
            console.error('Erro ao buscar o CEP:', error);
            alert('Não foi possível buscar o CEP. Verifique sua conexão com a internet.');
        }
    };

    // Adiciona um escutador ao campo de CEP. A busca é ativada quando o usuário clica fora do campo.
    cepInput.addEventListener('blur', (e) => buscarCep(e.target.value));

    // Verifica se a URL contém um parâmetro "editId"
    const params = new URLSearchParams(window.location.search);
    const editId = params.get('editId');
    
    // Se um editId for encontrado, significa que estamos em modo de edição.
    if (editId) {
        // Muda o título do formulário.
        tituloFormulario.textContent = 'Editar Dados do Aluno';
        // Procura na lista de alunos aquele que corresponde ao ID da URL.
        const alunoParaEditar = getAlunos().find(a => a.id === editId);
        
        // Se o aluno for encontrado, preenche o formulário com seus dados.
        if (alunoParaEditar) {
            // loop passa por cada propriedade do objeto do aluno.
            Object.keys(alunoParaEditar).forEach(key => {
                // Para cada propriedade, ele encontra o campo do formulário com o mesmo id.
                const input = document.getElementById(key);
                // Se o campo existir, ele define o seu valor.
                if (input) {
                    input.value = alunoParaEditar[key];
                }
            });
        }
    }

    // Adiciona um escutador que aguarda o envio do formulário.
    form.addEventListener('submit', (e) => {
        // Impede o comportamento padrão do formulário, que é recarregar a página.
        e.preventDefault();

        // Pega a lista atual de alunos.
        const alunos = getAlunos();
        // Cria um objeto com todos os valores preenchidos nos campos do formulário.
        const dadosDoFormulario = {
            nome: document.getElementById('nome').value, matricula: document.getElementById('matricula').value,
            anoNascimento: document.getElementById('anoNascimento').value, email: document.getElementById('email').value,
            curso: document.getElementById('curso').value, semestreEntrada: document.getElementById('semestreEntrada').value,
            status: document.getElementById('status').value, cep: document.getElementById('cep').value,
            rua: document.getElementById('rua').value, bairro: document.getElementById('bairro').value,
            cidade: document.getElementById('cidade').value, estado: document.getElementById('estado').value,
            numero: document.getElementById('numero').value, estadoCivil: document.getElementById('estadoCivil').value,
            fotoUrl: document.getElementById('fotoUrl').value
        };

        // Se estávamos no modo de edição...
        if (editId) {
            // Encontra a posição do aluno antigo na lista.
            const index = alunos.findIndex(a => a.id === editId);
            // Se encontrou o aluno...
            if (index !== -1) {
                // Substitui o aluno antigo pelo novo, mantendo o ID original.
                alunos[index] = { id: editId, ...dadosDoFormulario };
                alert('Aluno atualizado com sucesso!');
            }
        } else { // Se não, estávamos no modo de criação.
            // cria um novo objeto de aluno completo.
            const novoAluno = alunoFactory(dadosDoFormulario);
            // Adiciona o novo aluno ao final da lista.
            alunos.push(novoAluno);
            alert('Aluno cadastrado com sucesso!');
        }

        // Salva a lista de volta na memória.
        setAlunos(alunos);
        // Redireciona o usuário para a página principal.
        window.location.href = 'index.html';
    });
});
