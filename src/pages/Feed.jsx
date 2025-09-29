// src/pages/Feed.jsx
import { useEffect, useState } from "react";
import {
  Container, Heading, VStack, Box, Text, Avatar, HStack,
  Image, Button, Input, Spinner, useToast
} from "@chakra-ui/react";
import api from "../lib/api";
import { initSocket, getSocket } from "../lib/socket";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState({});
  const toast = useToast();

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts/all");
      setPosts(res.data.posts);
    } catch {
      toast({ title: "Failed to load feed", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (postId) => {
    try {
      const res = await api.post(`/posts/${postId}/like`);
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? res.data.post : p))
      );
    } catch {
      toast({ title: "Failed to like", status: "error" });
    }
  };

  const addComment = async (postId) => {
    const text = commentText[postId];
    if (!text) return;
    try {
      const res = await api.post(`/posts/${postId}/comment`, { content: text });
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? res.data.post : p))
      );
      setCommentText((prev) => ({ ...prev, [postId]: "" }));
    } catch {
      toast({ title: "Failed to comment", status: "error" });
    }
  };

  useEffect(() => {
    fetchPosts();
    const socket = initSocket();
    if (!socket) return;

    socket.on("newPost", (post) => {
      setPosts((prev) => [post, ...prev]);
    });

    socket.on("newComment", ({ postId, comment }) => {
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId ? { ...p, comments: [...p.comments, comment] } : p
        )
      );
    });

    return () => {
      if (socket) {
        socket.off("newPost");
        socket.off("newComment");
      }
    };
  }, []);

  if (loading) {
    return <Container py={20} textAlign="center"><Spinner size="xl" /></Container>;
  }

  return (
    <Container maxW="4xl" py={10}>
      <Heading size="xl" mb={6}>🔥 Your Feed</Heading>
      <VStack spacing={6} align="stretch">
        {posts.map((p) => (
          <Box
            key={p._id}
            p={5}
            bg="#0b0b0c"
            border="1px solid"
            borderColor="gray.800"
            rounded="lg"
          >
            <HStack mb={3}>
              <Avatar size="sm" src={p.author?.avatar} name={p.author?.username} />
              <Text fontWeight="bold">{p.author?.username}</Text>
              <Text fontSize="sm" color="gray.500">in {p.community?.name}</Text>
            </HStack>

            <Text mb={2}>{p.content}</Text>
            {p.media && <Image src={p.media} borderRadius="md" mb={3} />}

            <HStack spacing={4} mb={3}>
              <Button size="sm" onClick={() => toggleLike(p._id)}>
                ❤️ {p.likes.length}
              </Button>
              <Text fontSize="sm">{p.comments.length} comments</Text>
            </HStack>

            <VStack spacing={2} align="stretch">
              {p.comments.slice(-2).map((c) => (
                <HStack key={c._id} spacing={2}>
                  <Avatar size="xs" src={c.author?.avatar} name={c.author?.username} />
                  <Text fontSize="sm"><b>{c.author?.username}</b>: {c.content}</Text>
                </HStack>
              ))}
              <HStack>
                <Input
                  size="sm"
                  placeholder="Write a comment..."
                  value={commentText[p._id] || ""}
                  onChange={(e) =>
                    setCommentText((prev) => ({ ...prev, [p._id]: e.target.value }))
                  }
                />
                <Button size="sm" onClick={() => addComment(p._id)}>Post</Button>
              </HStack>
            </VStack>
          </Box>
        ))}
      </VStack>
    </Container>
  );
}
