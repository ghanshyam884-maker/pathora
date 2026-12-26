const USERS = 'pathora_users_v1';
const SESSION = 'pathora_session_v1';
export const readUsers = () => JSON.parse(localStorage.getItem(USERS) || '{}');
export const getUser = () => { const email = localStorage.getItem(SESSION); return email ? readUsers()[email] || null : null; };
export const saveUser = user => { const users = readUsers(); users[user.email] = user; localStorage.setItem(USERS, JSON.stringify(users)); localStorage.setItem(SESSION, user.email); };
export const signIn = (email, password) => { const user = readUsers()[email.toLowerCase().trim()]; if (!user || user.password !== password) throw new Error('Email or password is incorrect.'); localStorage.setItem(SESSION, user.email); return user; };
export const signUp = ({name,email,password}) => { const users = readUsers(); const key = email.toLowerCase().trim(); if (users[key]) throw new Error('An account with this email already exists.'); const user = {name:name.trim(),email:key,password,profile:null,roadmap:null,completed:[],createdAt:new Date().toISOString()}; users[key]=user; localStorage.setItem(USERS,JSON.stringify(users)); localStorage.setItem(SESSION,key); return user; };
export const updateUser = patch => { const user=getUser(); if(!user) return null; const next={...user,...patch}; const users=readUsers(); users[user.email]=next; localStorage.setItem(USERS,JSON.stringify(users)); return next; };
export const signOut = () => localStorage.removeItem(SESSION);
