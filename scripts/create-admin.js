import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
const rl=readline.createInterface({input,output});
try{
 if(!process.env.DATABASE_URL)throw new Error('Set DATABASE_URL before running this script.');
 const email=(await rl.question('Admin email: ')).trim().toLowerCase();
 const password=await rl.question('Admin password (12+ characters recommended): ');
 if(!/^\S+@\S+\.\S+$/.test(email))throw new Error('Enter a valid email address.');
 if(password.length<12)throw new Error('Use a password with at least 12 characters.');
 const hash=await bcrypt.hash(password,12);const sql=neon(process.env.DATABASE_URL);
 await sql`INSERT INTO admins(email,password_hash) VALUES(${email},${hash}) ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash`;
 console.log(`Admin account created/updated for ${email}.`);
}catch(e){console.error(e.message);process.exitCode=1;}finally{rl.close();}
