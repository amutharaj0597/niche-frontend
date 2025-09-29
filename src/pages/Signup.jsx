import { useState } from "react";
import {
  Container, VStack, Heading, FormControl, FormLabel, Input,
  Button, Text, useToast, Box
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../store/auth";

export default function Signup() {
  const toast = useToast();
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(form.username.trim(), form.email.trim(), form.password);
      toast({ title: "Account created!", status: "success" });
      navigate("/feed");
    } catch (err) {
      const msg = err?.response?.data?.message || "Signup failed";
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
        <Heading size="xl">Create Account</Heading>

        <FormControl isRequired>
          <FormLabel>Username</FormLabel>
          <Input name="username" placeholder="jane_doe" onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input name="email" type="email" placeholder="you@example.com" onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" placeholder="••••••••" onChange={onChange} />
        </FormControl>

        <Button type="submit" isLoading={loading} size="lg" variant="solid">Sign Up</Button>

        <Box>
          <Text color="gray.400">
            Already have an account?{" "}
            <Button as={Link} to="/login" variant="link" color="brand.200" p={0}>
              Log in
            </Button>
          </Text>
        </Box>
      </VStack>
    </Container>
  );
}
