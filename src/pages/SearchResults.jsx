import { useState, useEffect } from "react";
import {
  Container,
  Heading,
  VStack,
  Input,
  Button,
  Text,
  Box,
  HStack,
  Spinner,
  useToast,
} from "@chakra-ui/react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../lib/api";

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [posts, setPosts] = useState([]);
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const [postRes, commRes] = await Promise.all([
        api.get(`/search/posts?q=${query}`),
        api.get(`/search/communities?q=${query}`),
      ]);
      setPosts(postRes.data);
      setCommunities(commRes.data);
    } catch {
      toast({ title: "Search failed", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      handleSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  return (
    <Container maxW="4xl" py={10}>
      <VStack spacing={6} align="stretch">
        <Heading size="xl" bgGradient="linear(to-r, #ec4899, #8a3ffc)" bgClip="text">
          🔍 Search
        </Heading>

        <HStack>
          <Input
            placeholder="Search posts or communities..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            bg="gray.900"
          />
          <Button onClick={handleSearch} colorScheme="purple">
            Go
          </Button>
        </HStack>

        {loading && <Spinner size="lg" alignSelf="center" />}

        {/* Communities */}
        {communities.length > 0 && (
          <Box>
            <Heading size="md" mb={2} color="purple.200">
              Communities
            </Heading>
            {communities.map((c) => (
              <Box
                key={c._id}
                p={3}
                bg="#0b0b0c"
                rounded="md"
                mb={2}
                _hover={{ bg: "rgba(138,63,252,0.2)", cursor: "pointer" }}
                onClick={() => navigate(`/communities/${c._id}`)}
              >
                <Text fontWeight="bold">{c.name}</Text>
                <Text fontSize="sm" color="gray.400">
                  {c.description}
                </Text>
              </Box>
            ))}
          </Box>
        )}

        {/* Posts */}
        {posts.length > 0 && (
          <Box>
            <Heading size="md" mb={2} color="purple.200">
              Posts
            </Heading>
            {posts.map((p) => (
              <Box
                key={p._id}
                p={3}
                bg="#0b0b0c"
                rounded="md"
                mb={2}
                _hover={{ bg: "rgba(138,63,252,0.2)", cursor: "pointer" }}
                onClick={() => navigate(`/feed/${p._id}`)}
              >
                <Text>{p.content}</Text>
                <Text fontSize="sm" color="gray.400">
                  by {p.author?.username} in {p.community?.name}
                </Text>
              </Box>
            ))}
          </Box>
        )}
      </VStack>
    </Container>
  );
}
