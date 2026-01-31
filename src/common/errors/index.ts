export class BadRequestError extends Error {
	status = 400;
	code = 'BAD_REQUEST';
	constructor(message = 'Bad request') {
		super(message);
		this.name = 'BadRequestError';
	}
}

export class UnauthorizedError extends Error {
	status = 401;
	code = 'UNAUTHORIZED';
	constructor(message = 'Unauthorized') {
		super(message);
		this.name = 'UnauthorizedError';
	}
}

export class NotFoundError extends Error {
	status = 404;
	code = 'NOT_FOUND';
	constructor(message = 'Not found') {
		super(message);
		this.name = 'NotFoundError';
	}
}
