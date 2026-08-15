import {Router} from 'express'; import rateLimit from 'express-rate-limit'; import {login} from '../controllers/auth.controller';
const r=Router(); r.post('/login',rateLimit({windowMs:15*60*1000,max:10,standardHeaders:true,legacyHeaders:false}),login); export default r;
