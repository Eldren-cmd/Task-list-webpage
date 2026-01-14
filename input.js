let todos = [];
let inputValue = '';

const inputElement = document.getElementById('inputValue')
const addButton = document.getElementById('addButton')
const todoContainer = document.getElementById('todoContainer')
const statsContainer = document.getElementById('statsContainer')
const totalTasks = document.getElementById('totalTasks')
const completedTasks = document.getElementById('completedTasks')
const remainingTasks = document.getElementById('remainingTasks')

 function addTodo() {
            if (inputElement.value.trim() === '') return;
            
            const newTodo = {
                id: Date.now(),
                text: inputElement.value,
                completed: false
            };
            
            todos = [...todos, newTodo];
            inputElement.value = '';
            updateTodoList();
        }

        function toggleTodo(id) {
            todos = todos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
            updateTodoList();
        }

        function deleteTodo(id) {
            todos = todos.filter(todo => todo.id !== id);
            updateTodoList();
        }

        function handleKeyPress(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        }

        function updateTodoList() {
            if (todos.length === 0) {
                todoContainer.innerHTML = `
                    <div class="text-center py-12 text-gray-400">
                        <p class="text-lg">No tasks yet. Add one to get started!</p>
                    </div>
                `;
                statsContainer.classList.add('hidden');
            } else {
                todoContainer.innerHTML = `
                    <div class="space-y-2">
                        ${todos.map(todo => `
                            <div class="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
                                <!-- Checkbox -->
                                <button
                                    onclick="toggleTodo(${todo.id})"
                                    class="shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                                        todo.completed
                                            ? 'bg-green-500 border-green-500'
                                            : 'border-gray-300 hover:border-green-500'
                                    }"
                                >
                                    ${todo.completed ? `
                                        <span><i class="fa-solid fa-check"></i></span>
                                    ` : ''}
                                </button>

                                <!-- Todo Text -->
                                <span class="flex-1 ${
                                    todo.completed
                                        ? 'line-through text-gray-400'
                                        : 'text-gray-800'
                                }">
                                    ${todo.text}
                                </span>

                                <!-- Delete Button -->
                                <button
                                    onclick="deleteTodo(${todo.id})"
                                    class="text-red-500 hover:text-red-700 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                >        
                                    <span><i class="fa-solid fa-trash"></i></span>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                `;

                const completedCount = todos.filter(t => t.completed).length;
                const remainingCount = todos.filter(t => !t.completed).length;
                totalTasksElement.textContent = `${todos.length} total tasks`;
                completedTasksElement.textContent = `${completedCount} completed`;
                remainingTasksElement.textContent = `${remainingCount} remaining`;
                
                statsContainer.classList.remove('hidden');
            }
        }

        
        addButton.addEventListener('click', addTodo);
        inputElement.addEventListener('keypress', handleKeyPress);

        updateTodoList();
