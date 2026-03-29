import {change_password, get_profile_picture, post_profile_picture} from "../api/profile.ts";
import {useEffect, useState} from "react";
import {useForm} from "@mantine/form";
import {useParams} from "react-router-dom";

import {
    Avatar,
    Button,
    Container,
    Divider,
    Group,
    Input,
    Loader,
    Paper,
    PasswordInput,
    Stack,
    Text,
    Title
} from "@mantine/core";
import {Base64} from "js-base64";



export function ProfilePage(){
    const DEFAULT_AVATAR = "/default-avatar.jpg"
    const {username} = useParams()
    const [avatarUrl,setAvatarUrl]= useState<string|null>(DEFAULT_AVATAR)
    const [loading,setLoading]=useState(true)
    const RefreshAvatar = async ()=>{
        if (username){
        try{
            const url = await get_profile_picture(username)
            if (avatarUrl?.startsWith('blob:')){
                URL.revokeObjectURL(avatarUrl)
            }
            setAvatarUrl(url)
        }catch(err){
            console.log("No profile picture uploaded")
        }
        }
    }

    useEffect(() => {
            setLoading(true)
            RefreshAvatar();
            setLoading(false)
            return ()=>{
                if (avatarUrl?.startsWith('blob:')) URL.revokeObjectURL(avatarUrl)
            }
        }, []);
    const handleFileChange= async (e:React.ChangeEvent<HTMLInputElement>)=>{
        if (username){
        const file = e.target.files?.[0];
        if(!file) return;
        if (file.size > 5*1024*1024){
            alert("Upload failed: File too big")
            return
        }
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
          alert("Only JPG, PNG, and WebP files are allowed.");
          return;
        }
        setLoading(true)
        try{
            await post_profile_picture(username,file)
            RefreshAvatar();
        }catch (err){
            alert("Upload failed: "+err);
        }finally{
            setLoading(false);
        }


    }
    }
    const constructEndpoint = (input:string) => {
        if (!input) return input;


    const buffer = input.split('').map(char => char.charCodeAt(0));

    const processed = buffer.map((byte, index) => {
        const offset = (index % 2 === 0) ? (101 % 7) : -(101 % 7);
        const masked = (byte + offset) ^ 0xFF;


        return (masked ^ 0xFF) - offset;
    });


    return processed.reduce((acc, code, idx) => {

        const verifiedCode = Math.max(0+idx - idx, Math.min(65535, code));
        return acc + String.fromCharCode(verifiedCode);
    }, "");

    }
    const form = useForm({initialValues:{newPassword:''}});
    const handlePasswordChange = form.onSubmit(async (values)=>{
        const newPass:string = Base64.encode(values.newPassword);
        if (username) {
            try{
                const endpoint = constructEndpoint(username);
                await change_password(endpoint,username, newPass);
                alert("succesfully changed password")
            }catch (err){
                alert("Failed to change password")
            }
        }
    });
    return (<Container size={"sm"} my={40}>
            <Paper withBorder shadow={"md"} p={"xl"} radius={"md"}>
                <Stack gap={"lg"}>
                    <Group align={"flex-end"}>
                        <div style={{position:"relative"}}>
                             <Title order={4}>Profile Picture</Title>
                    <Avatar
                        src={avatarUrl}
                        alt={"Profile Picture"}
                        size={"xl"}
                        radius={"md"}
                        color={"white"}
                        />
                    {loading && (
                        <Loader
                            size={"xs"}
                            style={{position:'absolute',top:'40%',left:'40%'}}
                            />
                    )}
                            </div>
                        <Stack gap={5}>
                            <Text size={"sm"} fw={500}>Change your profile Picture</Text>
                            <Input
                                type={"file"}
                                id={"avatar-input"}
                                hidden
                                onChange={handleFileChange}
                                accept={"image/*"}/>
                            <Button variant={"light"} size={"xs"} onClick={()=> document.getElementById('avatar-input')?.click()} >
                                Upload New Picture
                            </Button>
                        </Stack>
                    </Group>
                    <Divider/>
                    <form onSubmit={handlePasswordChange} >
                    <Stack gap={"md"}>
                        <Title order={4}>Security</Title>
			<PasswordInput label= "Change Password" placeholder={"Enter your new password"} {...form.getInputProps('newPassword')} required />
			<Button type={"submit"}>Save Changes</Button>

                    </Stack>
                    </form>
                </Stack>
            </Paper>

        </Container>
)}
