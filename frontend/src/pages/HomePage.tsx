import { useState, useEffect } from 'react';
import {
    Container, Button, Group, Stack, Paper,
    Text, ActionIcon, Modal, PasswordInput, Title, Loader, Center, Alert, TextInput
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import {  IconPlus, IconTrash, IconAlertCircle } from '@tabler/icons-react';
import {addPassword, deletePassword, getPasswords} from "../api/passwords.ts";
import {useParams} from "react-router-dom";

   interface VaultItem {
     id: number;
     service: string;
     email: string;
     password: string;
   }

const PasswordDashboard = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [vault, setVault] = useState<VaultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const {username}=useParams();

  // 1. Fetch initial data
  const loadData = async () => {
    setLoading(true);
    if (!username) return;
    try {
      const d = await getPasswords(username);
      let data:VaultItem[] =[];
      for (let id=0;id<d.length;id++){
          const service = d[id].service;
          const email = d[id].email;
          const password = d[id].password;
          data.push({id,service,email,password});

      }
      setVault(data || []);
    } catch (err) {
      setError("Failed to load passwords. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 2. Setup Mantine Form
  const form = useForm({
    initialValues: { service: '', email: '', password: '' },
    validate: {
      service: (val) => (val.length < 2 ? 'Service name is required' : null),
      password: (val) => (val.length < 4 ? 'Password is too short' : null),
    },
  });

  // 3. Handle Add Action
  const handleAdd = form.onSubmit(async (values) => {
    if (!username) return;
      try {
      await addPassword(username,values);
      await loadData(); // Re-fetch to ensure UI is in sync with DB
      form.reset();
      close();
    } catch (err) {
      console.error("Error adding password:", err);
    }
  });

  // 4. Handle Delete Action
  const handleDelete = async (toDelete:VaultItem,username?:string) => {
    try {
        if (!toDelete.id) return;
        if (!username) return;
      await deletePassword(username,toDelete.service,toDelete.email);
      setVault((prev) => prev.filter((item) => item.id !== toDelete.id));
    } catch (err) {
      console.error("Error deleting password:", err);
    }
  };

  // 5. Search Filtering


  return (
    <Container size="sm" py="xl">
      <Paper shadow="md" p="xl" withBorder radius="lg">
        <Group justify="space-between" mb="xl">
          <Title order={2} fw={900} c="blue.7">Vault</Title>
          <Button
            leftSection={<IconPlus size={18} />}
            onClick={open}
            radius="md"
            variant="filled"
          >
            Add Password
          </Button>
        </Group>



        {error && (
          <Alert icon={<IconAlertCircle size={16} />} title="Error" color="red" mb="md">
            {error}
          </Alert>
        )}

        {loading ? (
          <Center py="xl"><Loader size="lg" type="dots" /></Center>
        ) : (
          <Stack gap="md">
            {vault.map((item) => (
              <Paper key={item.id} withBorder p="md" radius="md" bg="gray.0">
                <Group justify="space-between" wrap="nowrap">
                  <div style={{ flex: 1 }}>
                    <Text fw={700} size="sm">{item.service}</Text>
                    <Text size="xs" c="dimmed">{item.email}</Text>
                  </div>

                  <div style={{ width: '180px' }}>
                    <PasswordInput
                      variant="unstyled"
                      defaultValue={item.password}
                      readOnly
                      styles={{
                        input: {
                          fontFamily: 'monospace',
                          fontSize: '15px',
                          color: 'var(--mantine-color-blue-filled)'
                        }
                      }}
                    />
                  </div>

                  <ActionIcon
                    variant="light"
                    color="red"
                    onClick={() => handleDelete(item,username)}
                    size="lg"
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Paper>
            ))}


          </Stack>
        )}
      </Paper>

      {/* Add Password Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title={<Text fw={700}>Add New Credentials</Text>}
        centered
        radius="md"
      >
        <form onSubmit={handleAdd}>
          <Stack>
            <TextInput
              label="Service"
              placeholder="e.g. Netflix"
              required
              {...form.getInputProps('service')}
            />
            <TextInput
              label="Email or Username"
              placeholder="user@example.com"
              {...form.getInputProps('email')}
            />
            <PasswordInput
              label="Password"
              placeholder="Enter password"
              required
              {...form.getInputProps('password')}
            />
            <Button type="submit" fullWidth mt="md" size="md">
              Save to Vault
            </Button>
          </Stack>
        </form>
      </Modal>
    </Container>
  );
};

export default PasswordDashboard;