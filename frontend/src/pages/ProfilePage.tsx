import {get_profile_picture} from "../api/profile.ts";
import {useEffect, useState} from "react";


export function ProfilePage(){
    const id:string = "c3R1ZGVudAo="
    const [prof,setProf] =useState<string|null>(null)
    useEffect(() => {
        get_profile_picture(id).then((data)=>setProf(data)).catch((err)=>{console.error("Failed to fetch profile picture:",err);setProf("nogus");})
    }, []);
    return (<>
    <h1>{prof}</h1>
        </>
)}