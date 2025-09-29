import { useEffect, useState } from "react";
import {
  Container,
  Heading,
  VStack,
  HStack,
  Avatar,
  Text,
  Box,
  Spinner,
  useToast,
  Badge,
} from "@chakra-ui/react";
import api from "../lib/api";

export default function Leaderboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchLeaderboard = async () => {
    try {
      const res = await api.get("/leaderboard");
      setData(res.data.leaderboard);
    } catch (err) {
      toast({ title: "Failed to load leaderboard", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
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
      <Heading mb={8} size="2xl" bgGradient="linear(to-r, #ec4899, #8a3ffc)" bgClip="text">
        🏆 Leaderboard
      </Heading>
      <VStack spacing={4} align="stretch">
        {data.map((entry, idx) => (
          <Box
            key={entry.user._id}
            bg="#0b0b0c"
            p={5}
            rounded="lg"
            border="1px solid"
            borderColor="gray.800"
            boxShadow="0 0 16px rgba(138,63,252,0.25)"
          >
            <HStack spacing={5}>
              <Badge
                colorScheme="purple"
                fontSize="lg"
                px={3}
                py={1}
                rounded="md"
              >
                #{idx + 1}
              </Badge>
              <Avatar size="md" src={entry.user.avatar} name={entry.user.username} />
              <VStack align="start" spacing={1} flex={1}>
                <Text fontWeight="bold">{entry.user.username}</Text>
                <Text fontSize="sm" color="gray.400">
                  {entry.posts} posts • {entry.comments} comments • {entry.likes} likes
                </Text>
              </VStack>
              <Text fontSize="xl" fontWeight="extrabold" color="purple.300">
                {entry.score}
              </Text>
            </HStack>
          </Box>
        ))}
      </VStack>
    </Container>
  );
}
