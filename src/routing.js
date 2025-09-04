import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { links } from './utils/links';
import Gallery from './components/Gallery';
import Services from './components/ServiceSection';
import HomeSection from './components/HomeSection';
import LoginPage from './components/Login';
import Cart from './components/Cart';

const AppRoutes = () => (
    <Routes>
        <Route path={links.home} element={<HomeSection />} />
        <Route path={links.gallery} element={<Gallery />} />
        <Route path={links.services} element={<Services />} />
        <Route path={links.login} element={<LoginPage />} />
        <Route path={links.cart} element={<Cart />} />
        <Route path="*" element={<Navigate to={links.home} replace />} />
    </Routes>
);

export default AppRoutes;