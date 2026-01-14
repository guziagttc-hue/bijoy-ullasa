import Header from '@/components/giveaway/Header';
import GiveawayClient from '@/components/giveaway/GiveawayClient';
import Footer from '@/components/giveaway/Footer';
import StickyAd from '@/components/giveaway/StickyAd';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f0fdf4]">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-8 pb-32">
        <GiveawayClient />
      </main>
      <Footer />
      <StickyAd />
    </div>
  );
}
