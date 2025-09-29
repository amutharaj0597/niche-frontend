import { useState, useEffect } from "react";
import {
  Container,
  VStack,
  Heading,
  Textarea,
  Button,
  useToast,
  Image,
  Select,
  Input,
  Spinner,
} from "@chakra-ui/react";
import api from "../lib/api";
import { uploadFile } from "../lib/upload";

export default function CreatePost() {
  const [communities, setCommunities] = useState([]);
  const [communityId, setCommunityId] = useState("");
  const [content, setContent] = useState("");
  const [media, setMedia] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCommunities, setLoadingCommunities] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const { data } = await api.get("/communities");
        setCommunities(data);
      } catch {
        toast({ title: "Failed to load communities", status: "error" });
      } finally {
        setLoadingCommunities(false);
      }
    };
    fetchCommunities();
  }, [toast]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setLoading(true);
      const url = await uploadFile(file);
      setMedia(url);
      toast({ title: "Image uploaded!", status: "success" });
    } catch {
      toast({ title: "Upload failed", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!communityId || !content) {
      toast({ title: "Community and content required", status: "warning" });
      return;
    }
    try {
      setLoading(true);
      await api.post("/posts", {
        communityId, // backend expects communityId
        content,
        media,
      });
      toast({ title: "Post created!", status: "success" });
      setContent("");
      setMedia("");
      setCommunityId("");
    } catch {
      toast({ title: "Post failed", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxW="lg" py={10}>
      <VStack spacing={6} align="stretch">
        <Heading size="lg">Create New Post</Heading>

        {loadingCommunities ? (
          <Spinner size="md" />
        ) : (
          <Select
            placeholder="Select a community"
            value={communityId}
            onChange={(e) => setCommunityId(e.target.value)}
            bg="gray.900"
            color="gray.200"
            borderColor="gray.700"
            _hover={{ borderColor: "brand.500" }}
            _focus={{ borderColor: "brand.500", boxShadow: "0 0 0 1px #8a3ffc" }}
          >
            {communities.map((c) => (
              <option
                key={c._id}
                value={c._id}
                style={{
                  backgroundColor: "#0b0b0c",
                  color: "#e5e5e5",
                }}
              >
                {c.name}
              </option>
            ))}
          </Select>
        )}

        <Textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <Input type="file" accept="image/*" onChange={handleFileChange} />
        {media && <Image src={media} alt="Uploaded" borderRadius="md" />}

        <Button colorScheme="purple" onClick={handleSubmit} isLoading={loading}>
          Post
        </Button>
      </VStack>
    </Container>
  );
}
