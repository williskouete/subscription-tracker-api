const errorMiddleware = (err, req, res, next) => {
    try {
        let error = {...err};
        error.message = err.message;

        console.error(err);

        // Mongoose bad Object
        if(err.name === 'castError') {
            const message = 'Resource not found';

            error = new Error(message);
            error.statusCode = 404;
        }

        // Mongoose duplicate key
        if(err.code === 11000) {
            const message = 'Duplicate value entered';
            error = new Error(message);
            error.statusCode = 400;
        }

        // Mongoose validation error
        if(error.name === 'ValidationError') {
            const message = Object.values(err.errors).map(value => value.message);
            error = new Error(message.join(', '));
            error.statusCode = 400;
        }

        res.status(error.statusCode || 500).json({success: false, message: error.message || 'Server error'});
    } catch(error) {
        next(error);
    }
}

export default errorMiddleware;