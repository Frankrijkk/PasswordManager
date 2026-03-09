import {useAuth} from "../store/AuthContext.tsx";
import {Outlet, useNavigate} from "react-router-dom";
import {AppShell, Box, Button, Container, Group, Image, Menu} from "@mantine/core";
import {Base64} from "js-base64";
import {useEffect, useState} from "react";

export default function AppShellLayout(){
    const {username,logout} = useAuth();
    const navigate = useNavigate()
    const handleLogout= async()=>{
        await logout();
    }
    const [user,setUser]=useState(username)
    useEffect(() => {
        if (username){
        setUser(Base64.decode(username))
    }
    }, []);

    return(
        <AppShell
            header={{height:60}}
            padding="md"
            bg={"gray.0"}
                >
            <AppShell.Header
                px={"md"}
                bg={"gray"}
            >
                <Group h={"100%"} justify={"space-between"}>
                <Box
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                    }}
                >
                    <Box
                        onClick={() => navigate("/")}
                        style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
                    >
                        <Image src={"/vite.svg"} h={35} w={35} fit={"contain"} />
                    </Box>
                    <Menu shadow={"md"} width={200} position={"bottom-end"} >
                        <Menu.Target>
                            <Button variant={"filled"} color="dark" size={"sm"}>
                                {user}
                            </Button>
                        </Menu.Target>
                        <Menu.Dropdown>
                            <Menu.Item  onClick={() => {navigate(`/profile/${username}`)}}>
                                Profile
                            </Menu.Item>
                            <Menu.Divider />
                            <Menu.Item onClick={() => handleLogout()}>
                                Logout
                            </Menu.Item>
                        </Menu.Dropdown>
                    </Menu>
                </Box>
                    </Group>
            </AppShell.Header>
        <AppShell.Main display="flex" bg={"#242424"} style={{
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'center',
            minHeight:'calc(100vh-var(--app-shhell-header-height))'
        }}>
            <Container size={"lg"} pt={"xl"} bg={"#242424"}>
                <Outlet />
            </Container>
        </AppShell.Main>
        </AppShell>

)
}