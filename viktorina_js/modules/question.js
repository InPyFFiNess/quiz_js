export class Question {
    constructor(value, text, answers, correctAnswer) {
        this.value = value; 
        this.text = text; 
        this.answers = answers; 
        this.correctAnswer = correctAnswer;
        this.isAnswered = false;
        this.userAnswer = null;
    }

    checkAnswer(answer) {
        this.userAnswer = answer;
        this.isAnswered = true;
        return answer === this.correctAnswer;
    }

    isCorrect() {
        return this.userAnswer === this.correctAnswer;
    }
}