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
  Button,
} from "@chakra-ui/react";
import api from "../lib/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch {
      toast({ title: "Failed to load notifications", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch("/notifications/mark-read-all");
      fetchNotifications();
    } catch {
      toast({ title: "Failed to update notifications", status: "error" });
    }
  };

  useEffect(() => { fetchNotifications(); }, []);

  if (loading) return <Container py={20}><Spinner size="xl" /></Container>;

  return (
    <Container maxW="4xl" py={10}>
      <HStack justify="space-between" mb={6}>
        <Heading size="xl" bgGradient="linear(to-r, #ec4899, #8a3ffc)" bgClip="text">
          🔔 Notifications
        </Heading>
        <Button size="sm" onClick={markAllRead} colorScheme="purple">Mark all read</Button>
      </HStack>
      <VStack spacing={4} align="stretch">
        {notifications.length === 0 ? (
          <Text color="gray.400">No notifications yet</Text>
        ) : (
          notifications.map((n) => (
            <Box
              key={n._id}
              p={4}
              bg={n.isRead ? "#0b0b0c" : "rgba(138,63,252,0.15)"}
              border="1px solid"
              borderColor="gray.800"
              rounded="md"
            >
              <HStack spacing={3}>
                <Avatar size="sm" src={n.fromUser?.avatar} name={n.fromUser?.username} />
                <Text><b>{n.fromUser?.username || "System"}</b> {n.message}</Text>
              </HStack>
              <Text fontSize="xs" color="gray.500" mt={1}>
                {new Date(n.createdAt).toLocaleString()}
              </Text>
            </Box>
          ))
        )}
      </VStack>
    </Container>
  );
}
