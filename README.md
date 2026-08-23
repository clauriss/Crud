
# Gerenciador de Registros Acadêmicos

*Projeto da Sprint 1 - CompassUOL*

*Aluna: Clara de Lima Adriano*

O Gerenciador de Arquivos Acadêmicos é uma aplicação web 100% front-end desenvolvida para o gerenciamento de dados cadastrais de alunos. O sistema permite cadastrar, consultar, pesquisar, editar e deletar registros, com todas as informações salvas diretamente no navegador do usuário através da localStorage.

## Funcionalidades do Sistema

* 1.Cadastro e Edição de Alunos: Formulário para a inserção de novos alunos ou para a atualização de dados de registros existentes.

* 2.Preenchimento Automático de Endereço: Integração com a API ViaCEP que preenche automaticamente os campos de rua, bairro, cidade e estado a partir da inserção de um CEP válido.

* 3.Consulta e Listagem: A página principal exibe todos os alunos de forma organizada, agrupando-os por semestre de entrada (do mais recente ao mais antigo) e ordenando-os alfabeticamente dentro de cada grupo.

* 4.Pesquisa em Tempo Real: Filtrar a lista de alunos por nome ou por número de matrícula.

* 5.Perfil do Aluno: Cada aluno na lista possui um link para uma página de perfil individual, que exibe todas as suas informações cadastradas.

* 6.Exclusão de Registros: Funcionalidade para remover permanentemente o cadastro de um aluno do sistema, com uma etapa de confirmação para evitar exclusões acidentais.


##Tecnologias e Conceitos Aplicados
* HTML5. 

* CSS3. 

* JavaScript (ES6+). 

* Padrão de Projeto: Factory .

* APIs (Interfaces de Programação de Aplicação):  localStorage e ViaCEP.

## Estrutura das pastas 
    / (Raiz do repositório na branch Clara-Adriano)

    ├── .gitignore
    ├── README.md
    └── /gerenciamento-Cadastros/

    ├── index.html          # Página principal que exibe a lista de alunos.
    ├── cadastro.html       # Página com o formulário de cadastro e edição.
    ├── perfil.html         # Página que exibe os detalhes de um aluno.
    ├── style.css           # Folha de estilo centralizada.
    ├── script.js           # Lógica da página de listagem (index.html).
    ├── cadastro.js         # Lógica da página de cadastro (cadastro.html).
    └── perfil.js           # Lógica da página de perfil (perfil.html).
