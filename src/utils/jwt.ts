import jwt from 'jsonwebtoken'; import {env} from '../config/env';
export function signToken(adminId:string){return jwt.sign({adminId},env.JWT_SECRET,{expiresIn:env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn']});}
export function verifyToken(token:string){return jwt.verify(token,env.JWT_SECRET) as {adminId:string};}
