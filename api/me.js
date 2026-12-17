import {readSession} from '../lib/auth.js';import {json} from '../lib/http.js';
export default function handler(req,res){if(req.method!=='GET')return json(res,405,{error:'Method not allowed'});const s=readSession(req);return s?json(res,200,{email:s.email}):json(res,401,{error:'Not logged in'});}
