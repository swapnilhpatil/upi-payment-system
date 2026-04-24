import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

export interface AuthRequest extends Request {
  user?: IUser | null;
}

const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void | Response> => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string };
            req.user = await User.findById(decoded.userId).select('-password');
            return next();
        } catch (error) {
            console.error(`Error in protect middleware: ${error}. Received token starting with: ${token?.substring(0, 10)}...`);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } 
    if(!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
}

export default protect;
