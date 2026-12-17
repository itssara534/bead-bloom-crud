import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
const COOKIE='bb_admin_session';
const b64 = v => Buffer.from(v).toString('base64url');
function signature(payload){return crypto.createHmac('sha256',process.env.SESSION_SECRET||'').update(payload).digest('base64url');}
export function cookieHeader(value,maxAge=60*60*8){const secure=process.env.NODE_ENV==='production'?'; Secure':'';return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;}
export function createSession(email){if(!process.env.SESSION_SECRET||process.env.SESSION_SECRET.length<32)throw new Error('SESSION_SECRET must contain at least 32 characters');const payload=b64(JSON.stringify({email,exp:Date.now()+8*60*60*1000}));return `${payload}.${signature(payload)}`;}
export function readSession(req){const raw=req.headers.cookie||'';const value=raw.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!value)return null;const [payload,sig]=value.split('.');if(!payload||!sig)return null;const expected=signature(payload);const a=Buffer.from(sig),b=Buffer.from(expected);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return null;try{const data=JSON.parse(Buffer.from(payload,'base64url').toString());return data.exp>Date.now()?data:null;}catch{return null;}}
export async function requireAuth(req,res){const session=readSession(req);if(!session){res.status(401).json({error:'Please log in again.'});return null;}return session;}
export const hashPassword = p => bcrypt.hash(p,12);
export const verifyPassword = (p,h) => bcrypt.compare(p,h);
