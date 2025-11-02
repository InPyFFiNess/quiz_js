import { Question } from './question.js';

export class Quiz {
    constructor() {
        this.questions = this.generateQuestions();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.totalQuestions = this.questions.length;
    }

    generateQuestions() {
        return [
            new Question(
                100,
                "Какое животное является самым большим на Земле?",
                ["Слон", "Синий кит", "Жираф", "Бегемот"],
                "Синий кит"
            ),
            new Question(
                200,
                "Сколько сердец у осьминога?",
                ["1", "2", "3", "4"],
                "3"
            ),
            new Question(
                300,
                "Какое животное может поворачивать голову на 270 градусов?",
                ["Сова", "Жираф", "Змея", "Кошка"],
                "Сова"
            ),
            new Question(
                400,
                "Как называется детёныш тюленя?",
                ["Щенок", "Котёнок", "Белёк", "Тюленёнок"],
                "Белёк"
            ),
            new Question(
                500,
                "Какое млекопитающее умеет летать?",
                ["Белка", "Летучая мышь", "Страус", "Кенгуру"],
                "Летучая мышь"
            ),
            new Question(
                600,
                "Сколько лет живут попугаи ара в дикой природе?",
                ["10-15 лет", "20-30 лет", "30-50 лет", "60-80 лет"],
                "30-50 лет"
            ),
            new Question(
                700,
                "Какое животное имеет самый громкий голос?",
                ["Лев", "Синий кит", "Слон", "Обезьяна-ревуна"],
                "Синий кит"
            ),
            new Question(
                800,
                "Сколько пальцев у кошки на передней лапе?",
                ["4", "5", "6", "7"],
                "5"
            ),
            new Question(
                900,
                "Какое животное спит стоя?",
                ["Лошадь", "Корова", "Слон", "Все вышеперечисленные"],
                "Все вышеперечисленные"
            ),
            new Question(
                1000,
                "Как называется группа львов?",
                ["Стая", "Прайд", "Стадо", "Семья"],
                "Прайд"
            )
        ];
    }

    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    answerCurrentQuestion(answer) {
        const currentQuestion = this.getCurrentQuestion();
        const isCorrect = currentQuestion.checkAnswer(answer);
        
        if (isCorrect) {
            this.score += currentQuestion.value;
        }
        
        return isCorrect;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            return true;
        }
        return false;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            return true;
        }
        return false;
    }

    isFinished() {
        return this.currentQuestionIndex >= this.questions.length - 1 && 
               this.getCurrentQuestion().isAnswered;
    }

    getProgress() {
        return {
            current: this.currentQuestionIndex + 1,
            total: this.totalQuestions
        };
    }

    reset() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.questions.forEach(question => {
            question.isAnswered = false;
            question.userAnswer = null;
        });
    }
}