// src/pages/PostPage.jsx
import { useEffect, useState } from "react";
import {
  Container, Heading, Box, Text, Avatar, VStack, HStack,
  Image, Input, Button, Spinner, useToast
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import api from "../lib/api";
import { getSocket } from "../lib/socket";

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const toast = useToast();

  const fetchPost = async () => {
    try {
      // backend does not have GET /posts/:id, so fetch all and filter
      const res = await api.get("/posts/all");
      const found = res.data.posts.find((p) => p._id === id);
      setPost(found);
    } catch {
      toast({ title: "Failed to load post", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    try {
      const res = await api.post(`/posts/${id}/comment`, { content: comment });
      setPost(res.data.post);
      setComment("");
    } catch {
      toast({ title: "Failed to comment", status: "error" });
    }
  };

  useEffect(() => {
    fetchPost();
    const socket = getSocket();
    if (socket) {
      socket.emit("joinCommunity", post?.community?._id);
      socket.on("newComment", ({ postId, comment }) => {
        if (postId === id) {
          setPost((prev) => ({
            ...prev,
            comments: [...prev.comments, comment],
          }));
        }
      });
    }
    return () => {
      if (socket) socket.off("newComment");
    };
  }, [id]);

  if (loading) return <Container py={20}><Spinner size="xl" /></Container>;
  if (!post) return <Container py={20}><Text>Post not found</Text></Container>;

  return (
    <Container maxW="2xl" py={10}>
      <Box bg="#0b0b0c" p={6} rounded="lg" border="1px solid" borderColor="gray.800">
        <HStack mb={3}>
          <Avatar size="sm" src={post.author?.avatar} name={post.author?.username} />
          <Text fontWeight="bold">{post.author?.username}</Text>
        </HStack>
        <Text mb={2}>{post.content}</Text>
        {post.media && <Image src={post.media} borderRadius="md" mb={3} />}
        <Heading size="md" mb={3}>Comments</Heading>
        <VStack align="stretch" spacing={3}>
          {post.comments.map((c) => (
            <HStack key={c._id} spacing={2}>
              <Avatar size="xs" src={c.author?.avatar} />
              <Text fontSize="sm"><b>{c.author?.username}</b>: {c.content}</Text>
            </HStack>
          ))}
        </VStack>
        <HStack mt={4}>
          <Input
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button onClick={addComment}>Send</Button>
        </HStack>
      </Box>
    </Container>
  );
}
