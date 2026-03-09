import {createContext, type ReactNode, useContext, useEffect, useState} from 'react'
import  {apiLogin,apiDeleteAccount, apiLogout, apiRegister} from '../api/auth'
import {Base64} from "js-base64";

interface AuthState{
    username:string | null;
    accessToken:string | null;
    refreshToken:string | null;
}
interface AuthContextValue extends AuthState{
    login: (username:string,password:string)=>Promise<void>;
    registerAndLogin: (username:string,password:string)=>Promise<void>;
    logout: ()=>Promise<void>;
    deleteAccount: ()=>Promise<void>;
}
const AuthContext = createContext<AuthContextValue|undefined> (undefined);


export function AuthProvider({children}:{children: ReactNode}) {
    const [state, setState] = useState<AuthState>(() => ({
        username: localStorage.getItem('username'),
        accessToken: localStorage.getItem('access_token'),
        refreshToken: localStorage.getItem('refresh_token'),
    }));

    useEffect(()=>{
        if(state.accessToken){
            localStorage.setItem('access_token',state.accessToken)
        }else {
            localStorage.removeItem('access_token')
        }
        if(state.refreshToken){
            localStorage.setItem('refresh_token',state.refreshToken)
        }else {
            localStorage.removeItem('refresh_token')
        }
        if(state.username){
            localStorage.setItem('username',state.username)
        }else{
            localStorage.removeItem('username')
        }
    },[state])
    const login = async (username:string,password:string)=>{
        const tokens = await apiLogin(username,password)
        const user = Base64.encode(username);
        setState({
            username:user,
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token,
        })
    }
    const registerAndLogin = async (username: string, password: string) => {
        await apiRegister(username, password);
        await login(username, password);
    };

    const logout = async () => {
        const token=localStorage.getItem('refresh_token')
        if (state.username&&token) {
            await apiLogout(state.username,token);
        }
        setState({ username: null, accessToken: null, refreshToken: null });
    };

    const deleteAccount = async () => {
        if (state.username) {
            await apiDeleteAccount(state.username);
        }
        setState({ username: null, accessToken: null, refreshToken: null });
    };
    return (
        <AuthContext.Provider value={{...state,login,registerAndLogin,logout,deleteAccount}}>{children}</AuthContext.Provider>
    )


}
export function useAuth(){
    const ctx = useContext(AuthContext)
    if (!ctx) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return ctx
}