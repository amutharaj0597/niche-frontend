// src/pages/Profile.jsx
import { useState, useEffect } from "react";
import {
  Container,
  Heading,
  Avatar,
  VStack,
  Input,
  Button,
  Textarea,
  useToast,
  Spinner,
  Box,
  Flex,
  Text,
  Progress,
} from "@chakra-ui/react";
import api from "../lib/api";
import useAuth from "../store/auth";
import { uploadFile } from "../lib/upload";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const toast = useToast();

  // fetch latest profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile/me");
        setUsername(res.data.user.username || "");
        setBio(res.data.user.bio || "");
        setAvatar(res.data.user.avatar || "");
        setUser(res.data.user);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };
    fetchProfile();
  }, [setUser]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setProgress(0);

      // uploadFile(file, onProgress)
      const url = await uploadFile(file, (p) => setProgress(p));
      setAvatar(url);
      toast({ title: "Avatar uploaded!", status: "success", duration: 3000 });
    } catch (err) {
      console.error("Upload error:", err);
      toast({
        title: "Upload failed",
        description: err.message || "See console for details",
        status: "error",
        duration: 6000,
      });
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const res = await api.put("/profile/me", {
        username,
        bio,
        avatar,
      });
      setUser(res.data.user);
      toast({ title: "Profile updated", status: "success" });
    } catch (err) {
      console.error("Update failed:", err);
      toast({
        title: "Update failed",
        description: err?.response?.data?.message || err.message || "Server error",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxW="lg" py={10}>
      <VStack spacing={6} align="stretch">
        <Heading textAlign="center" size="xl">
          My Profile
        </Heading>

        <Flex direction="column" align="center" gap={4}>
          <Avatar size="2xl" src={avatar} name={username} />
          <Input type="file" accept="image/*" onChange={handleAvatarChange} maxW="lg" />
          {uploading && (
            <Box w="full" maxW="lg">
              <Text fontSize="sm" mb={2}>
                Uploading avatar: {progress}%
              </Text>
              <Progress value={progress} size="sm" colorScheme="purple" />
            </Box>
          )}
        </Flex>

        <Input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          bg="rgba(255,255,255,0.02)"
        />

        <Textarea
          placeholder="Tell us about yourself..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          bg="rgba(255,255,255,0.02)"
        />

        <Button
          colorScheme="purple"
          onClick={handleSave}
          isLoading={loading}
          w="full"
        >
          Save Changes
        </Button>
      </VStack>
    </Container>
  );
}
