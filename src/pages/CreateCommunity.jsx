import {
  Container, VStack, Heading, FormControl, FormLabel,
  Input, Textarea, Button, useToast
} from "@chakra-ui/react";
import { useState } from "react";
import api from "../lib/api";

export default function CreateCommunity() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/communities", {
        name: form.name,
        description: form.description,
        tags: [],
      });
      toast({ title: "Community created!", status: "success" });
      setForm({ name: "", description: "" });
    } catch (err) {
      toast({ title: err?.response?.data?.message || "Failed to create", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxW="lg" py={10}>
      <VStack
        as="form"
        onSubmit={onSubmit}
        spacing={6}
        align="stretch"
        bg="#0b0b0c"
        p={8}
        rounded="md"
        border="1px solid"
        borderColor="gray.800"
        boxShadow="0 0 24px rgba(138,63,252,0.25)"
      >
        <Heading size="2xl">Create New Community</Heading>

        <FormControl isRequired>
          <FormLabel>Community Name</FormLabel>
          <Input name="name" value={form.name} onChange={onChange} placeholder="Chill Gang" />
        </FormControl>

        <FormControl>
          <FormLabel>Description</FormLabel>
          <Textarea name="description" value={form.description} onChange={onChange}
            placeholder="A place for chill people" />
        </FormControl>

        <Button type="submit" isLoading={loading} size="lg" variant="solid">
          Create Community
        </Button>
      </VStack>
    </Container>
  );
}
