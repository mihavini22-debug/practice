document.addEventListener('DOMContentLoaded', function() {
    const addTaskForm = document.getElementById('addTaskForm');
    const tasksContainer = document.getElementById('tasksContainer');
    const emptyState = document.getElementById('emptyState');
    
    // Загрузка задач из localStorage при загрузке страницы
    loadTasks();
    
    // Обработчик отправки формы
    addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const taskTitle = document.getElementById('taskTitle').value.trim();
        const taskDescription = document.getElementById('taskDescription').value.trim();
        
        if (taskTitle) {
            addTask(taskTitle, taskDescription);
            addTaskForm.reset();
        }
    });
    
    // Функция добавления задачи
    function addTask(title, description) {
        // Скрыть сообщение о пустом списке
        emptyState.style.display = 'none';
        
        // Создание карточки задачи
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.dataset.id = Date.now(); // Используем временную метку как ID
        
        taskCard.innerHTML = `
            <h3 class="task-title">${escapeHtml(title)}</h3>
            <p class="task-description">${description ? escapeHtml(description) : 'Описание отсутствует'}</p>
            <div class="task-actions">
                <button class="btn btn-danger delete-btn">Удалить</button>
            </div>
        `;
        
        // Добавление обработчика для кнопки удаления
        const deleteBtn = taskCard.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {
            taskCard.remove();
            saveTasks();
            checkEmptyState();
        });
        
        // Добавление карточки в контейнер
        tasksContainer.appendChild(taskCard);
        
        // Сохранение задач в localStorage
        saveTasks();
    }
    
    // Функция сохранения задач в localStorage
    function saveTasks() {
        const tasks = [];
        const taskCards = tasksContainer.querySelectorAll('.task-card');
        
        taskCards.forEach(card => {
            const title = card.querySelector('.task-title').textContent;
            const description = card.querySelector('.task-description').textContent;
            
            tasks.push({
                id: card.dataset.id,
                title: title,
                description: description === 'Описание отсутствует' ? '' : description
            });
        });
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Функция загрузки задач из localStorage
    function loadTasks() {
        const savedTasks = localStorage.getItem('tasks');
        
        if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            
            if (tasks.length > 0) {
                emptyState.style.display = 'none';
                
                tasks.forEach(task => {
                    const taskCard = document.createElement('div');
                    taskCard.className = 'task-card';
                    taskCard.dataset.id = task.id;
                    
                    taskCard.innerHTML = `
                        <h3 class="task-title">${escapeHtml(task.title)}</h3>
                        <p class="task-description">${task.description ? escapeHtml(task.description) : 'Описание отсутствует'}</p>
                        <div class="task-actions">
                            <button class="btn btn-danger delete-btn">Удалить</button>
                        </div>
                    `;
                    
                    // Добавление обработчика для кнопки удаления
                    const deleteBtn = taskCard.querySelector('.delete-btn');
                    deleteBtn.addEventListener('click', function() {
                        taskCard.remove();
                        saveTasks();
                        checkEmptyState();
                    });
                    
                    tasksContainer.appendChild(taskCard);
                });
            }
        }
    }
    
    // Функция проверки пустого состояния
    function checkEmptyState() {
        const taskCards = tasksContainer.querySelectorAll('.task-card');
        
        if (taskCards.length === 0) {
            emptyState.style.display = 'block';
        }
    }
    
    // Функция экранирования HTML для безопасности
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});