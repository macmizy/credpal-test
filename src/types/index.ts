
// Augment Express Request type to include user
import 'express';
declare global {
	namespace Express {
		interface Request {
			user?: {
				id: string;
				email?: string;
				[key: string]: any;
			};
		}
	}
}

