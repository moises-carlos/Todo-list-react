import { useState } from 'react';
import './App.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState('');

  function adicionarTarefa(e) {
    e.preventDefault();
    if (input.trim()) {
      setTarefas([...tarefas, { text: input, completed: false }]);
      setInput('');
    }
  }

  function removerTarefa(index) {
    const novasTarefas = [...tarefas];
    novasTarefas.splice(index, 1);
    setTarefas(novasTarefas);
  }

  return (
    <div className="app-container">
      <h1>Minha Lista de Tarefas</h1>
      <form className="todo-form" onSubmit={adicionarTarefa}>
        <input
          className="todo-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nova tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>
      <ul className="todo-list">
        {tarefas.map((tarefa, index) => (
          <li
            key={index}
            className="todo-item"
          >
            <span className="todo-item-text">
              {tarefa.text}
            </span>
            <div className="todo-actions">
              <button onClick={() => removerTarefa(index)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;