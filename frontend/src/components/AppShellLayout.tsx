import {useAuth} from "../store/AuthContext.tsx";
import {Outlet, useNavigate} from "react-router-dom";
import {AppShell, Box, Button, Container, Image, Menu} from "@mantine/core";

export default function AppShellLayout(){
    const {username,logout} = useAuth();
    const navigate = useNavigate()
    const handleLogout= async()=>{
        await logout();
    }
    return(
        <AppShell
            header={{height:60}}
            padding="md"
            bg={"gray.0"}
                >
            <AppShell.Header
                px={"md"}
                style={{
                    display: "flex",
                    backgroundColor: "white",
                    borderBottom: "1px solid #e9ecef",
                    zIndex: 100,
                }}
            >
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
                    <Menu shadow={"md"} width={200}>
                        <Menu.Target>
                            <Button variant={"filled"} color="dark" size={"sm"}>
                                {username}
                            </Button>
                        </Menu.Target>
                        <Menu.Dropdown>
                            <Menu.Item onClick={() => {navigate(`/profile/${username}`)}}>
                                Profile
                            </Menu.Item>
                            <Menu.Divider />
                            <Menu.Item onClick={() => handleLogout()}>
                                Logout
                            </Menu.Item>
                        </Menu.Dropdown>
                    </Menu>
                </Box>
            </AppShell.Header>
        <AppShell.Main bg={"#242424"}>
            <Container size={"lg"} pt={"xl"}>
                <Outlet />
            </Container>
        </AppShell.Main>
        </AppShell>

)
}