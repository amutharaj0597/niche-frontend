import { useState } from "react";
import {
  Container, VStack, Heading, FormControl, FormLabel, Input,
  Button, Text, useToast, Box
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../store/auth";

export default function Login() {
  const toast = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      toast({ title: "Welcome back!", status: "success" });
      navigate("/feed");
    } catch (err) {
      const msg = err?.response?.data?.message || "Login failed";
      toast({ title: msg, status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxW="md" py={12}>
      <VStack
        as="form"
        onSubmit={onSubmit}
        spacing={6}
        align="stretch"
        bg="#0b0b0c"
        p={8}
        rounded="lg"
        border="1px solid"
        borderColor="gray.800"
        boxShadow="0 0 24px rgba(138,63,252,0.25)"
      >
        <Heading size="xl">Log In</Heading>

        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input name="email" type="email" placeholder="you@example.com" onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" placeholder="••••••••" onChange={onChange} />
        </FormControl>

        <Button type="submit" isLoading={loading} size="lg" variant="solid">Log In</Button>

        <Box>
          <Text color="gray.400">
            New here?{" "}
            <Button as={Link} to="/signup" variant="link" color="brand.200" p={0}>
              Create an account
            </Button>
          </Text>
        </Box>
      </VStack>
    </Container>
  );
}
