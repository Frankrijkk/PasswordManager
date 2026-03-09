import api from "./axios";

export interface TokenResponse{
    access_token:string;
    refresh_token:string;
    expires_in:number;
}

export async function apiLogin(username:string,password:string):Promise<TokenResponse>{
    const {data} = await api.post<TokenResponse>('/login',{username,password});
    return data;
}
export async function apiRegister(username:string,password:string):Promise<void>{
    await api.post<TokenResponse>('/register',{username,password});
}
export async function apiRefresh(username:string,refreshToken:string):Promise<TokenResponse>{
    const {data} = await api.post<TokenResponse>('/refresh',{
        username:username,
        refresh_token:refreshToken
    })
    return data
}
export async function apiLogout(username:string,refreshToken:string):Promise<void>{
    await api.post('/logout',{username:username,refresh_token:refreshToken});
}
export async function apiDeleteAccount(username:string):Promise<void>{
    await api.post('/delete-account',{username});
}