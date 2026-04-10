import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../shared/UI/Layout/Layout.tsx";
import LoginPage from "../pages/LoginPage/LoginPage.tsx";
import HomePage from "../pages/HomePage/HomePage.tsx";
import ArchivePage from "../pages/ArchivePage/ArchivePage.tsx";
import LobbyPage from "../pages/LobbyPage/LobbyPage.tsx";
import GamePage from "../pages/GamePage/GamePage.tsx";
import ProfilePage from "../pages/ProfilePage/ProfilePage.tsx";
import SettingsPage from "../pages/SettingsPage/SettingsPage.tsx";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage.tsx";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Layout Component={HomePage} />} />
      <Route path="/archive" element={<Layout Component={ArchivePage} />} />
      <Route path="/lobby" element={<Layout Component={LobbyPage} />} />
      <Route path="/game" element={<Layout Component={GamePage} />} />
      <Route path="/profile" element={<Layout Component={ProfilePage} />} />
      <Route path="/settings" element={<Layout Component={SettingsPage} />} />
      <Route path="*" element={<Layout Component={NotFoundPage} />} />
    </Routes>
  );
};

export default AppRoutes;
