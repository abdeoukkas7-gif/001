import { useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { useAppStore } from '@/store/useAppStore';
import { TopBar } from '@/components/layout/TopBar';
import { BottomNav } from '@/components/layout/BottomNav';
import { QuickJump } from '@/components/layout/QuickJump';
import { HomeScreen } from '@/features/home/HomeScreen';
import { CoverStudio } from '@/features/cover/CoverStudio';
import { IndexStudio } from '@/features/index/IndexStudio';
import { PrintGuide } from '@/features/guide/PrintGuide';
import { ToastHost } from '@/components/layout/ToastHost';

export default function App() {
  const { lang, darkMode, activeTab, setTab, galleryTarget, setGalleryTarget, quickJumpOpen, setQuickJumpOpen } = useAppStore();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('dark', darkMode);
  }, [lang, darkMode]);

  // Android hardware back button
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let handle: any;
    (async () => {
      handle = await CapApp.addListener('backButton', () => {
        const s = useAppStore.getState();
        if (s.galleryTarget) { s.setGalleryTarget(null); return; }
        if (s.quickJumpOpen) { s.setQuickJumpOpen(false); return; }
        if (s.activeTab !== 'home') { s.setTab('home'); return; }
        CapApp.exitApp();
      });
    })();
    return () => { handle?.remove?.(); };
  }, []);

  return (
    <div className="app-bg min-h-screen text-ink dark:text-[#eef2f7]">
      <TopBar />
      <main className="mx-auto max-w-[1600px] px-3 sm:px-5 pb-28 pt-[calc(76px+env(safe-area-inset-top,0px))]">
        <div key={activeTab} className="animate-in">
          {activeTab === 'home' && <HomeScreen />}
          {activeTab === 'covers' && <CoverStudio />}
          {activeTab === 'index' && <IndexStudio />}
          {activeTab === 'guide' && <PrintGuide />}
        </div>
      </main>
      <BottomNav />
      <QuickJump />
      <ToastHost />
      {/* Print mount point handled by studios */}
    </div>
  );
}
