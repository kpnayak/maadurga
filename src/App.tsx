/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { ActiveTab, PhotoItem, PujaInfo } from './types';
import { 
  subscribeToPhotos, 
  subscribeToPujaInfo, 
  subscribeToAuth,
  logoutAdmin 
} from './firebase';
import { DEFAULT_PHOTOS, DEFAULT_PUJA_INFO } from './data/defaultContent';
import { Navbar } from './components/Navbar';
import { Hero3DScene } from './components/Hero3DScene';
import { MemoriesGallery } from './components/MemoriesGallery';
import { DonationSection } from './components/DonationSection';
import { AboutSection } from './components/AboutSection';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    // Check initial route or URL hash
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('/admin') || hash.includes('admin')) {
      return 'admin';
    }
    return 'home';
  });

  const [photos, setPhotos] = useState<PhotoItem[]>(DEFAULT_PHOTOS);
  const [pujaInfo, setPujaInfo] = useState<PujaInfo>(DEFAULT_PUJA_INFO);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Sync URL hash with tabs
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash === 'admin') {
        setActiveTab('admin');
      } else if (hash === 'memories') {
        setActiveTab('memories');
      } else if (hash === 'donate') {
        setActiveTab('donate');
      } else if (hash === 'about') {
        setActiveTab('about');
      } else if (hash === 'home' || !hash) {
        setActiveTab('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Subscribe to live Firestore photos & info
  useEffect(() => {
    const unsubPhotos = subscribeToPhotos((items) => {
      setPhotos(items);
    });

    const unsubInfo = subscribeToPujaInfo((info) => {
      setPujaInfo(info);
    });

    const unsubAuth = subscribeToAuth((user) => {
      setCurrentUser(user);
    });

    return () => {
      unsubPhotos();
      unsubInfo();
      unsubAuth();
    };
  }, []);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.location.hash = `#/${tab}`;
  };

  return (
    <div className="min-h-screen bg-[#1a0505] bg-immersive-glow text-[#f5f2ed] font-sans selection:bg-[#D4AF37] selection:text-[#1a0505] flex flex-col justify-between relative overflow-x-hidden">
      <div>
        {/* Navigation Bar */}
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
          isAdminLoggedIn={!!currentUser} 
        />

        {/* PUBLIC ROUTE: HOME PAGE */}
        {activeTab === 'home' && (
          <main className="space-y-12">
            {/* 1. 3D Hero Scene */}
            <Hero3DScene 
              onExploreClick={() => handleTabChange('memories')}
              onDonateClick={() => handleTabChange('donate')}
            />

            {/* 2. Photo Gallery Memories Section */}
            <MemoriesGallery photos={photos} />

            {/* 3. Scan-to-Pay Donation Section */}
            <DonationSection />

            {/* 4. About & Puja Info Section */}
            <AboutSection pujaInfo={pujaInfo} />
          </main>
        )}

        {/* PUBLIC ROUTE: MEMORIES ONLY VIEW */}
        {activeTab === 'memories' && (
          <main className="pt-8">
            <MemoriesGallery photos={photos} />
          </main>
        )}

        {/* PUBLIC ROUTE: DONATE ONLY VIEW */}
        {activeTab === 'donate' && (
          <main className="pt-8">
            <DonationSection />
          </main>
        )}

        {/* PUBLIC ROUTE: ABOUT ONLY VIEW */}
        {activeTab === 'about' && (
          <main className="pt-8">
            <AboutSection pujaInfo={pujaInfo} />
          </main>
        )}

        {/* ROUTE PROTECTION: /admin */}
        {activeTab === 'admin' && (
          <main className="pt-6">
            {currentUser ? (
              <AdminDashboard 
                photos={photos} 
                pujaInfo={pujaInfo} 
                onLogout={async () => {
                  await logoutAdmin();
                  setCurrentUser(null);
                }} 
              />
            ) : (
              <AdminLogin 
                onSuccess={(user) => {
                  if (user) setCurrentUser(user);
                  setActiveTab('admin');
                }} 
              />
            )}
          </main>
        )}
      </div>

      {/* Footer */}
      <Footer onNavigate={handleTabChange} />
    </div>
  );
}
