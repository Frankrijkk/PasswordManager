import api from "./axios.ts"



export async function get_profile_picture(username:string):Promise<string> {
    const response = await api.get(`/profile/${username}/get_profile_picture`,{responseType:'blob'});
    return URL.createObjectURL(response.data)
}
export async function post_profile_picture(username:string,file:File){
    const formData=new FormData();
    formData.append('file',file)
    return await api.post(`/profile/${username}/post_profile_picture`,formData)
}

export async function change_password(endpoint:string,username:string,newPassword:string){
    return await api.post(`/profile/${endpoint}/change_password`, {newPassword,username})

}