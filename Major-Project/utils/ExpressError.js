class ExpressError extends Error{
    constructor(stastusCode, message){
        super();
        this.statusCode = statusCode;
        this.message = message;
    };
};

module.exports = ExpressError ;