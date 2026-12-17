import {cookieHeader} from '../lib/auth.js';import {json} from '../lib/http.js';
export default function handler(req,res){if(req.method!=='POST')return json(res,405,{error:'Method not allowed'});res.setHeader('Set-Cookie',cookieHeader('',0));return json(res,200,{ok:true});}
