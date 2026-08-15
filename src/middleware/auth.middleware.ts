import {Request,Response,NextFunction} from 'express'; import {verifyToken} from '../utils/jwt';
export interface AuthRequest extends Request {adminId?:string}
export function requireAuth(req:AuthRequest,res:Response,next:NextFunction){try{const h=req.headers.authorization;if(!h?.startsWith('Bearer '))return res.status(401).json({success:false,message:'Authentication required'});const p=verifyToken(h.slice(7));req.adminId=p.adminId;next();}catch{return res.status(401).json({success:false,message:'Invalid or expired token'});}}
