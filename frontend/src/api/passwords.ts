import api from "./axios.ts";
    interface Passwordinfo {
     service: string;
     email: string;
     password: string;
   }
export async function addPassword(username:string,values:Passwordinfo){
    await api.post(`/passwords/${username}/add`,values)
}
export async function deletePassword(username:string,service:string,email:string){
    await api.post(`/passwords/${username}/delete`,{service,email})
}
export async function getPasswords(username:string):Promise<Passwordinfo[]>{
    const response = await api.get<Record<string, string>>(`/passwords/${username}`)
    let resp:Passwordinfo[] = [];
    for (const [serviceandemail,password] of Object.entries(response.data)) {
        const sandelist = serviceandemail.split("|||");
        const service = sandelist[0];
        const email = sandelist[1];
        resp.push({service,email,password})
    }
    return resp;
}
