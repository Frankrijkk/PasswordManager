import {useState} from 'react'
import {useForm} from '@mantine/form'
import {useAuth} from "../store/AuthContext.tsx";
import {Link,useNavigate} from "react-router-dom";
import {Container,Paper,TextInput,PasswordInput,Button,Title,Stack,Group,Anchor,Alert} from '@mantine/core'
import axios from "axios";


export default function Login() {
    const form = useForm({initialValues:{username: '',password:''}});
    const {login}=useAuth();
    const navigate = useNavigate();
    const [error,setError] = useState<string | null>(null);

    const handleSubmit = form.onSubmit(async (values) => {
        try {
            await login(values.username,values.password);
            navigate('/');
        } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 401){
                setError('Invalid username or password');
            }else{
            setError('Something went wrong. Please try again later.');
        }}
    })
    return (
        <Container size={420} my="xl" bg={"#242424"}>
            <Title ta="center">Super password manager</Title>
            <Paper withBorder shadow="md" p="lg" mt="lg" radius="md">
                <form onSubmit={handleSubmit}>
                    <Stack>
                        {error && (
                            <Alert color="red" variant="light">
                                {error}
                            </Alert>
                        )}

                        <TextInput label="Username" {...form.getInputProps('username')} required />
                        <PasswordInput label="Password" {...form.getInputProps('password')} required />
                        <Button type="submit" fullWidth>
                            Log in
                        </Button>
                        <Group justify="center" gap="xs" mt="sm">
                            <span>Don't have an account? </span>
                            <Anchor component={Link} to="/register" size="sm">
                                Register
                            </Anchor>
                        </Group>
                    </Stack>
                </form>
            </Paper>
        </Container>
            );
        }
