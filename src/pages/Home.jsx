import { Container, Heading, Text, Button, VStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import useAuth from "../store/auth";

export default function Home() {
  const { isAuthed } = useAuth();

  return (
    <Container centerContent py={20}>
      {isAuthed ? (
        <VStack spacing={6}>
          <Heading
            size="2xl"
            bgGradient="linear(to-r, #ec4899, #8a3ffc)"
            bgClip="text"
          >
            Welcome back 👋
          </Heading>
          <Text fontSize="lg" color="gray.300">
            Jump back into the community!
          </Text>
          <Button as={Link} to="/feed" colorScheme="purple" size="lg">
            Go to Feed
          </Button>
        </VStack>
      ) : (
        <VStack spacing={6}>
          <Heading
            size="2xl"
            bgGradient="linear(to-r, #ec4899, #8a3ffc)"
            bgClip="text"
          >
            Niche Community
          </Heading>
          <Text fontSize="lg" color="gray.300" maxW="2xl" textAlign="center">
            Discover, join, and build niche communities with real-time threads,
            reactions, and more.
          </Text>
          <Button as={Link} to="/signup" colorScheme="purple" size="lg">
            Get Started
          </Button>
        </VStack>
      )}
    </Container>
  );
}
