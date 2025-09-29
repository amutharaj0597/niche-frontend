import { useEffect, useState } from "react";
import {
  Container,
  VStack,
  Heading,
  Text,
  Button,
  Box,
  Spinner,
  useToast,
} from "@chakra-ui/react";
import api from "../lib/api";

export default function Communities() {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchCommunities = async () => {
    try {
      const { data } = await api.get("/communities");
      setCommunities(data);
    } catch (err) {
      toast({ title: "Failed to load communities", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const joinCommunity = async (id) => {
    try {
      await api.post(`/communities/join/${id}`);
      toast({ title: "Joined community!", status: "success" });
      fetchCommunities(); // refresh list
    } catch (err) {
      toast({
        title: err?.response?.data?.message || "Failed to join",
        status: "error",
      });
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  if (loading) {
    return (
      <Container maxW="4xl" py={20} textAlign="center">
        <Spinner size="xl" />
      </Container>
    );
  }

  return (
    <Container maxW="4xl" py={10}>
      <VStack spacing={6} align="stretch">
        <Heading size="xl">🌐 Communities</Heading>
        {communities.length === 0 ? (
          <Text color="gray.400">No communities found</Text>
        ) : (
          communities.map((c) => (
            <Box
              key={c._id}
              bg="#0b0b0c"
              p={6}
              rounded="lg"
              border="1px solid"
              borderColor="gray.800"
              boxShadow="0 0 18px rgba(138,63,252,0.2)"
            >
              <Heading size="md" mb={2}>
                {c.name}
              </Heading>
              <Text mb={4} color="gray.400">
                {c.description || "No description"}
              </Text>
              <Button
                size="sm"
                variant="solid"
                onClick={() => joinCommunity(c._id)}
              >
                Join
              </Button>
            </Box>
          ))
        )}
      </VStack>
    </Container>
  );
}
