//src/app.jsx
import { Routes, Route } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feed from "./pages/Feed";
import CreateCommunity from "./pages/CreateCommunity";
import ProtectedRoute from "./ProtectedRoute";
import Communities from "./pages/Communities";
import Leaderboard from "./pages/Leaderboard";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import SearchResults from "./pages/SearchResults";
import PostPage from "./pages/PostPage";

export default function App() {
  return (
    <Box minH="100vh">
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/feed" element={<Feed />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/create-community" element={<CreateCommunity />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/profile/me" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/profile/me" element={<Profile />} />
          <Route path="/feed" element={<Feed />} />
  <Route path="/feed/:id" element={<PostPage />} />   {/* NEW */}
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Box>
  );
}
