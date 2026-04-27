export class AppError extends Error {
    statusCode : number;
    explanation: string;
    constructor(statusCode : number, message : string){
        super(message);
        this.statusCode = statusCode;
        this.explanation = message;
    }
}

