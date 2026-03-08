import api from "./axios.ts"



export async function get_profile_picture(username:string):Promise<string> {
    const response = await api.get(`/profile/${username}/get_profile_picture`);
    return response.data;
}