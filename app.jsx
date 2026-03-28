const { useState, useEffect } = React;

function App() {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('premium-todos');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return [];
            }
        }
        return [
            { id: 1, text: '리액트 공부하기', completed: false },
            { id: 2, text: '멋진 UI 디자인 만들기', completed: true },
            { id: 3, text: '투두리스트 완성하기', completed: false }
        ];
    });
    
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        localStorage.setItem('premium-todos', JSON.stringify(todos));
    }, [todos]);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        
        const newTodo = {
            id: Date.now(),
            text: inputValue.trim(),
            completed: false
        };
        
        setTodos([newTodo, ...todos]);
        setInputValue('');
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const completedCount = todos.filter(t => t.completed).length;

    return (
        <div className="app-container">
            <div className="header">
                <h1>오늘의 할 일</h1>
                <p>무엇을 계획하고 계신가요?</p>
            </div>

            <form onSubmit={handleAdd} className="input-group">
                <input 
                    type="text" 
                    placeholder="할 일을 입력하세요..." 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button type="submit" className="btn-add" aria-label="추가">
                    <i className="ph ph-plus"></i>
                </button>
            </form>

            {todos.length > 0 ? (
                <ul className="todo-list">
                    {todos.map(todo => (
                        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                                <div className="checkbox">
                                    {todo.completed && <i className="ph ph-check-bold"></i>}
                                </div>
                                <span className="todo-text">{todo.text}</span>
                            </div>
                            <button 
                                className="btn-delete" 
                                onClick={() => deleteTodo(todo.id)}
                                aria-label="삭제"
                            >
                                <i className="ph ph-trash"></i>
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="empty-state">
                    <i className="ph ph-list-checks"></i>
                    <p>모든 할 일을 마쳤습니다!</p>
                </div>
            )}

            <div className="stats">
                <span>총 {todos.length}개</span>
                <span className="stat-badge">완료 {completedCount}개</span>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
