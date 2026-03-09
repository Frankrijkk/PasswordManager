import api from "./axios.ts"



export async function get_profile_picture(username:string):Promise<string> {
    const response = await api.get(`/profile/${username}/get_profile_picture`,{responseType:'blob'});
    return URL.createObjectURL(response.data)
}
export async function post_profile_picture(username:string,file:File){
    const formData=new FormData();
    formData.append('file',file)
    return api.post(`/profile/${username}/post_profile_picture`,formData)
}