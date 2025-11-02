import { Quiz } from './modules/quiz.js';
import { UI } from './modules/ui.js';

class QuizGame {
    constructor() {
        this.quiz = new Quiz();
        this.ui = new UI();
        this.init();
    }

    init() {
        this.showStartScreen();
    }

    showStartScreen() {
        this.ui.renderStartScreen();
        this.ui.bindStartButton(() => {
            this.showQuestionScreen();
        });
    }

    showQuestionScreen() {
        const currentQuestion = this.quiz.getCurrentQuestion();
        const progress = this.quiz.getProgress();
        
        this.ui.renderQuestionScreen(currentQuestion, progress);
        
        this.ui.bindAnswerButtons((answer) => {
            if (!currentQuestion.isAnswered) {
                const isCorrect = this.quiz.answerCurrentQuestion(answer);
                this.ui.showAnswerFeedback(isCorrect, currentQuestion.correctAnswer);

                setTimeout(() => {
                    this.showQuestionScreen();
                }, 1000);
            }
        });

        this.ui.bindNextButton(() => {
            if (this.quiz.nextQuestion()) {
                this.showQuestionScreen();
            }
        });

        this.ui.bindPrevButton(() => {
            if (this.quiz.previousQuestion()) {
                this.showQuestionScreen();
            }
        });

        this.ui.bindFinishButton(() => {
            this.showResultsScreen();
        });
    }

    showResultsScreen() {
        const totalPossible = this.quiz.questions.reduce((sum, q) => sum + q.value, 0);
        this.ui.renderResultsScreen(this.quiz.score, totalPossible);
        
        this.ui.bindRestartButton(() => {
            this.quiz.reset();
            this.showStartScreen();
        });
    }
}

new QuizGame();