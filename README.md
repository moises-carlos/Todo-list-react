# Minha Lista de Tarefas em React

Este é um projeto simples de uma lista de tarefas (To-Do List) criado com React e Vite. O objetivo é demonstrar conceitos fundamentais do React, como componentes, JSX, estado e manipulação de eventos.

## O que foi feito

O projeto consiste em uma aplicação de página única onde o usuário pode:

-   Adicionar novas tarefas a uma lista.
-   Remover tarefas existentes da lista.

O estilo da aplicação foi ajustado para ser mais moderno e agradável, utilizando CSS com variáveis para um tema escuro fixo.

## Conceitos Fundamentais do React

### JSX: JavaScript e XML

JSX é uma extensão de sintaxe para JavaScript que se parece muito com HTML. Ele nos permite escrever estruturas de marcação de forma declarativa dentro do nosso código JavaScript.

**Diferença para o HTML:**

-   **Não é HTML:** Apesar da semelhança, o JSX é transformado (transpilado) em chamadas de função `React.createElement()` pelo Babel. O navegador não entende JSX diretamente.
-   **JavaScript Embutido:** Você pode usar expressões JavaScript diretamente no JSX, envolvendo-as em chaves `{}`.
-   **Atributos:** Atributos HTML como `class` e `for` se tornam `className` e `htmlFor` em JSX para evitar conflitos com palavras-chave do JavaScript.

**Exemplo no projeto:**

```jsx
// Isso parece HTML, mas é JSX
<div className="app-container">
  <h1>Minha Lista de Tarefas</h1>
  {/* ... */}
</div>
```

### Componentes: Blocos de Construção da UI

Componentes são como funções JavaScript que aceitam entradas (chamadas "props") e retornam elementos React que descrevem o que deve aparecer na tela. Eles permitem dividir a UI em partes independentes e reutilizáveis.

No nosso projeto, `App` é o componente principal que encapsula toda a lógica e a estrutura da aplicação.

```jsx
// Definição de um componente funcional
function App() {
  // ... lógica e estado ...

  // Retorna a descrição da UI
  return (
    <div className="app-container">
      {/* ... */}
    </div>
  );
}
```

### Hook `useState`: Gerenciando o Estado

O estado (`state`) é um objeto que armazena dados que podem mudar ao longo do tempo e que afetam o que é renderizado. O hook `useState` é a forma como adicionamos estado a componentes funcionais.

`useState` retorna um par de valores: o valor do estado atual e uma função que permite atualizá-lo.

**Uso no projeto:**

Nós usamos o `useState` para duas coisas:

1.  `tarefas`: Para guardar o array de tarefas da nossa lista.
2.  `input`: Para controlar o valor do campo de texto onde o usuário digita uma nova tarefa.

```jsx
// tarefas é o estado atual, setTarefas é a função para atualizá-lo
const [tarefas, setTarefas] = useState([]);

// input é o estado atual, setInput é a função para atualizá-lo
const [input, setInput] = useState('');
```

Quando `setTarefas` ou `setInput` são chamadas, o React re-renderiza o componente `App` com os novos valores, atualizando a UI automaticamente.

### Manipulando Arrays e Propriedades

**Manipulação de Arrays como Estado:**

Em React, nunca devemos modificar o estado diretamente. Em vez disso, criamos uma nova cópia do array com as alterações desejadas.

-   **Adicionar um item:** Usamos o operador *spread* (`...`) para criar um novo array contendo todos os itens antigos mais o novo.

    ```javascript
    // Adiciona um novo objeto de tarefa ao final do array
    setTarefas([...tarefas, { text: input, completed: false }]);
    ```

-   **Remover um item:** Usamos o método `splice` em uma cópia do array para remover o item desejado.

    ```javascript
    function removerTarefa(index) {
      // 1. Cria uma cópia do array de tarefas
      const novasTarefas = [...tarefas];
      // 2. Remove 1 item na posição 'index'
      novasTarefas.splice(index, 1);
      // 3. Atualiza o estado com o novo array
      setTarefas(novasTarefas);
    }
    ```

**Propriedades (Props): Passando Dados para Componentes**

Embora este projeto use um único componente, em aplicações maiores, passamos dados de um componente pai para um componente filho através de "props".

No nosso caso, a propriedade mais visível é a `key`. Ao renderizar uma lista de elementos, o React precisa de uma `key` única para cada item para poder identificar quais itens mudaram, foram adicionados ou removidos de forma eficiente.

```jsx
{tarefas.map((tarefa, index) => (
  // 'key' é uma prop especial que ajuda o React
  <li key={index} className="todo-item">
    {/* ... */}
  </li>
))}
```

## Como Executar o Projeto

1.  Clone o repositório.
2.  Instale as dependências: `npm install`
3.  Execute o servidor de desenvolvimento: `npm run dev`