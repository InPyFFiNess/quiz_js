export class UI {
    constructor() {
        this.app = document.getElementById('app');
    }

    renderStartScreen() {
        this.app.innerHTML = `
            <div class="quiz-container start-screen">
                <h1>Увлекательная Викторина</h1>
                <p>Проверьте свои знания о животных! Ответьте на 10 вопросов разной сложности.</p>
                <button class="btn btn-primary" id="start-btn">Начать викторину</button>
            </div>
        `;
    }

    renderQuestionScreen(question, progress) {
        this.app.innerHTML = `
            <div class="quiz-container question-screen">
                <div class="question-value">${question.value} очков</div>
                <h2>Вопрос ${progress.current} из ${progress.total}</h2>
                <div class="question-text">${question.text}</div>
                
                <div class="answers-grid">
                    ${question.answers.map(answer => `
                        <button class="answer-btn" data-answer="${answer}">
                            ${answer}
                        </button>
                    `).join('')}
                </div>
                
                <div class="navigation-buttons">
                    ${progress.current > 1 ? '<button class="btn btn-secondary" id="prev-btn">← Предыдущий</button>' : ''}
                    ${question.isAnswered && progress.current < progress.total ? 
                      '<button class="btn btn-primary" id="next-btn">Следующий →</button>' : ''}
                    ${question.isAnswered && progress.current === progress.total ?
                      '<button class="btn btn-primary" id="finish-btn">Завершить викторину</button>' : ''}
                </div>
            </div>
        `;
    }

    renderResultsScreen(score, totalPossible) {
        const percentage = Math.round((score / totalPossible) * 100);
        let message = '';
        
        if (percentage >= 90) message = 'Потрясающе! Вы настоящий эксперт!';
        else if (percentage >= 70) message = 'Отлично! Хорошие знания!';
        else if (percentage >= 50) message = 'Неплохо! Есть куда стремиться!';
        else message = 'Попробуйте ещё раз! Вы сможете лучше!';

        this.app.innerHTML = `
            <div class="quiz-container results-screen">
                <h2>Результаты викторины</h2>
                <div class="score">${score} / ${totalPossible}</div>
                <div class="result-message">${message}</div>
                <button class="btn btn-primary" id="restart-btn">Пройти ещё раз</button>
            </div>
        `;
    }

    showAnswerFeedback(isCorrect, correctAnswer) {
        const answerButtons = document.querySelectorAll('.answer-btn');
        
        answerButtons.forEach(btn => {
            btn.disabled = true;
            if (btn.dataset.answer === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.dataset.answer !== correctAnswer && btn.classList.contains('selected')) {
                btn.classList.add('incorrect');
            }
        });
    }

    bindStartButton(handler) {
        document.getElementById('start-btn')?.addEventListener('click', handler);
    }

    bindAnswerButtons(handler) {
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const answer = e.target.dataset.answer;
                handler(answer);
            });
        });
    }

    bindNextButton(handler) {
        document.getElementById('next-btn')?.addEventListener('click', handler);
    }

    bindPrevButton(handler) {
        document.getElementById('prev-btn')?.addEventListener('click', handler);
    }

    bindFinishButton(handler) {
        document.getElementById('finish-btn')?.addEventListener('click', handler);
    }

    bindRestartButton(handler) {
        document.getElementById('restart-btn')?.addEventListener('click', handler);
    }
}