import { useState } from "react";
import {
  Box,
  Flex,
  HStack,
  Button,
  Spacer,
  Text,
  Input,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Avatar,
  Badge,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { SearchIcon, BellIcon, ChevronDownIcon } from "@chakra-ui/icons";
import useAuth from "../store/auth";

export default function Navbar() {
  const { isAuthed, logout, user } = useAuth();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
      setSearch(""); // clear search box
    }
  };

  return (
    <Box bg="#0b0b0c" px={6} py={3} borderBottom="1px solid" borderColor="gray.800">
      <Flex align="center" gap={6}>
        {/* Brand */}
        <Text
          fontSize="xl"
          fontWeight="black"
          bgGradient="linear(to-r, #ec4899, #8a3ffc)"
          bgClip="text"
        >
          Niche <b>Community</b>
        </Text>

        {/* Main links */}
        {isAuthed && (
          <HStack spacing={6}>
            <Button as={Link} to="/" variant="link" color="gray.200">
              Home
            </Button>
            <Button as={Link} to="/feed" variant="link" color="gray.200">
              Feed
            </Button>
            <Button as={Link} to="/communities" variant="link" color="gray.200">
              Communities
            </Button>
            <Button as={Link} to="/create-post" variant="link" color="gray.200">
              Create Post
            </Button>
            <Button as={Link} to="/create-community" variant="link" color="gray.200">
              Create Community
            </Button>
            <Button as={Link} to="/leaderboard" variant="link" color="gray.200">
              Leaderboard
            </Button>
          </HStack>
        )}

        <Spacer />

        {/* Right side */}
        {isAuthed ? (
          <HStack spacing={4}>
            {/* Search */}
            <Flex align="center" gap={2}>
              <Input
                placeholder="Search..."
                size="sm"
                bg="gray.900"
                color="gray.200"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <IconButton
                aria-label="search"
                icon={<SearchIcon />}
                size="sm"
                colorScheme="purple"
                onClick={handleSearch}
              />
            </Flex>

            {/* Notifications */}
            <Box position="relative">
              <IconButton
                as={Link}
                to="/notifications"
                aria-label="notifications"
                icon={<BellIcon />}
                size="sm"
                variant="ghost"
                color="gray.200"
              />
              <Badge
                position="absolute"
                top="0"
                right="0"
                colorScheme="red"
                rounded="full"
                fontSize="0.6em"
              >
                3
              </Badge>
            </Box>

            {/* Profile Menu */}
            <Menu>
              <MenuButton
                as={Button}
                variant="ghost"
                rightIcon={<ChevronDownIcon />}
                color="gray.200"
              >
                <HStack>
                  <Avatar size="sm" name={user?.username} src={user?.avatar} />
                  <Text fontSize="sm">{user?.username}</Text>
                </HStack>
              </MenuButton>
              <MenuList
                bg="#0b0b0c"
                borderColor="gray.700"
                color="gray.200"
                _hover={{ bg: "gray.800" }}
              >
                <MenuItem
                  as={Link}
                  to="/profile/me"
                  _hover={{ bg: "gray.800", color: "white" }}
                >
                  My Profile
                </MenuItem>
                <MenuItem
                  as={Link}
                  to="/settings"
                  _hover={{ bg: "gray.800", color: "white" }}
                >
                  Settings
                </MenuItem>
                <MenuItem
                  onClick={logout}
                  color="red.400"
                  _hover={{ bg: "gray.800", color: "red.300" }}
                >
                  Sign Out
                </MenuItem>
              </MenuList>
            </Menu>
          </HStack>
        ) : (
          <HStack spacing={3}>
            <Button as={Link} to="/login" size="sm" variant="outline">
              Log In
            </Button>
            <Button as={Link} to="/signup" size="sm" variant="solid">
              Sign Up
            </Button>
          </HStack>
        )}
      </Flex>
    </Box>
  );
}
