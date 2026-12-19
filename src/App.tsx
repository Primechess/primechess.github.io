import { useCallback, useEffect, useState } from 'react';
import { AgentSpecModal } from './components/AgentSpecModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackModal } from './components/PackModal';
import { PacksSection } from './components/PacksSection';
import { AboutSection, Footer, NotationMarquee } from './components/Sections';
import { parsePacksManifest, type PackItem } from './utils/packs';

export default function App() {
  const [packs, setPacks] = useState<PackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPack, setSelectedPack] = useState<PackItem | null>(null);
  const [specOpen, setSpecOpen] = useState(false);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}data/packs.json`, {
        cache: 'no-cache',
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while reading data/packs.json`);
      }
      const raw: unknown = await response.json();
      const manifest = parsePacksManifest(raw);
      setPacks(manifest.packs);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to read catalog manifest'
      );
      setPacks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F6F8]">
      <Navbar />
      <main>
        <HeroSection />
        <PacksSection
          packs={packs}
          loading={loading}
          error={error}
          onRetry={() => void loadCatalog()}
          onSelectPack={setSelectedPack}
        />
        <NotationMarquee />
        <AboutSection />
      </main>
      <Footer onOpenAgentSpec={() => setSpecOpen(true)} />

      <PackModal pack={selectedPack} onClose={() => setSelectedPack(null)} />
      <AgentSpecModal open={specOpen} onClose={() => setSpecOpen(false)} />
    </div>
  );
}
