import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Search, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import lutteursService, { Lutteur } from "@/services/lutteursService";
import { Button } from "@/components/ui/button";

interface Fighter {
  id: string;
  name: string;
  region: string;
  status: "active" | "eliminated";
  supports: number;
  rewards: number;
}

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="counter-animate">
      {displayValue.toLocaleString()}{suffix}
    </span>
  );
};

const FighterCard = ({ fighter, onSupportSuccess }: { fighter: Fighter; onSupportSuccess: (fighterId: string) => void }) => {
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);

    try {
      await lutteursService.supporterLutteur({
        lutteur: fighter.id,
        raison: "Performance",
      });
    } catch (error) {
      console.error("Erreur lors du soutien:", error);
    }

    onSupportSuccess(fighter.id);
    setShowSuccessAnimation(true);
    setTimeout(() => {
      setShowSuccessAnimation(false);
      setIsLiking(false);
    }, 2200);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="group mx-auto w-full bg-white rounded-2xl shadow-md hover:shadow-2xl hover:shadow-orange-500/10 overflow-hidden border border-gray-100 transition-shadow duration-300"
      >
        {/* Accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-orange-500 to-amber-400" />

        <div className="relative flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 h-48 sm:h-52 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px] text-gray-900" />

          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-orange-200 via-orange-100 to-white ring-4 ring-white shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <User size={42} className="text-orange-400" />
          </div>

          <div className="absolute top-3 right-3">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-heading uppercase tracking-wide font-semibold shadow-sm ${
                fighter.status === "active"
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {fighter.status === "active" ? "EN LICE" : "ÉLIMINÉ"}
            </span>
          </div>
        </div>

        <div className="px-5 py-4 bg-white">
          <h3 className="font-heading text-lg font-bold uppercase text-gray-900 mb-1 tracking-tight truncate">
            {fighter.name}
          </h3>
          {/* <p className="text-orange-500 text-xs flex items-center gap-1 font-semibold mb-3">
            <MapPin size={13} />
            {fighter.region}
          </p> */}

          <div className="flex items-center gap-1.5 text-sm mb-4">
            <Heart
              size={16}
              className={
                fighter.supports > 0
                  ? "text-orange-500 fill-orange-500"
                  : "text-gray-300"
              }
            />
            <span className="text-gray-900 font-semibold">
              <AnimatedCounter value={fighter.supports} />
            </span>
            <span className="text-gray-400">soutiens</span>
          </div>

          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={handleLike}
            disabled={isLiking}
            className="w-full px-3 py-2.5 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-80 text-white font-heading text-[11px] font-bold uppercase tracking-tight rounded-lg shadow-sm transition-all"
          >
            <motion.span
              animate={isLiking ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Heart size={15} className={isLiking ? "fill-white" : ""} />
            </motion.span>
            J'aime mon lutteur
          </motion.button>
        </div>
      </motion.div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccessAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md overflow-hidden"
          >
            {/* Confettis */}
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`confetti-${i}`}
                initial={{ y: -100, x: Math.random() * window.innerWidth }}
                animate={{
                  y: window.innerHeight + 100,
                  rotate: 360,
                }}
                transition={{
                  duration: 2.5,
                  delay: Math.random() * 0.3,
                  ease: "linear",
                }}
                className="absolute text-3xl"
              >
                {['🎉', '✨', '⭐'][Math.floor(Math.random() * 3)]}
              </motion.div>
            ))}

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="text-center relative"
            >
              {/* Étoiles qui tournent */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    x: Math.cos((i * Math.PI * 2) / 8) * 180,
                    y: Math.sin((i * Math.PI * 2) / 8) * 180,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="absolute top-1/2 left-1/2 text-4xl"
                >
                  ⭐
                </motion.div>
              ))}
              
              {/* Emoji principal */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
                className="text-9xl mb-6"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(251, 146, 60, 0.6))',
                }}
              >
                💪
              </motion.div>
              
              {/* Message */}
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-heading text-5xl md:text-6xl font-bold text-primary uppercase"
              >
                Aller {fighter.name} !!!
              </motion.h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
};

const LutteursPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [fighters, setFighters] = useState<Fighter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 3;

  // Fonction pour mapper les données de l'API vers le format du frontend
  const mapLutteurToFighter = (lutteur: Lutteur): Fighter => ({
    id: lutteur.id,
    name: lutteur.nom,
    region: lutteur.region,
    status: !lutteur.en_lisse ? "active" : "eliminated",
    supports: lutteur.total_soutiens,
    rewards: 0, // À ajuster selon votre API
  });

  // Charger les lutteurs au montage du composant
  useEffect(() => {
    const fetchLutteurs = async () => {
      try {
        setLoading(true);
        const data = await lutteursService.getLutteurs();
        const mappedFighters = data.map(mapLutteurToFighter);
        setFighters(mappedFighters);
        setError(null);
      } catch (err) {
        console.error("Erreur lors du chargement des lutteurs:", err);
        setError("Impossible de charger les lutteurs");
      } finally {
        setLoading(false);
      }
    };

    fetchLutteurs();
  }, []);

  const activeFighters = useMemo(
    () => fighters.filter((fighter) => fighter.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [fighters, searchQuery],
  );

  return (
    <Layout>
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase mb-4">
              LES <span className="bg-gradient-to-r from-primary via-orange-500 to-orange-500 bg-clip-text text-transparent">LUTTEURS</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Découvrez les participants et suivez leurs parcours.
            </p>
          </motion.div>

          {/* Search and Filters */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-8 text-center">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 max-w-4xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-2 items-stretch mb-3 justify-center">
              {/* Search Bar */}
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  placeholder="Rechercher un lutteur..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-1.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm"
                />
              </div>

            </div>
          </motion.div>

          {/* Lutteurs en Lice - Toujours affichés */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            {/* <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 uppercase text-center">
              Tous les lutteurs
            </h2> */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {activeFighters.slice((activePage - 1) * itemsPerPage, activePage * itemsPerPage).map((fighter) => (
                <AnimatePresence mode="popLayout" key={fighter.id}>
                  <FighterCard 
                    fighter={fighter} 
                    onSupportSuccess={(fighterId) => {
                      setFighters(prev => prev.map(f => 
                        f.id === fighterId ? { ...f, supports: f.supports + 1 } : f
                      ));
                    }}
                  />
                </AnimatePresence>
              ))}
            </div>
            
            {activeFighters.length > itemsPerPage && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActivePage(p => Math.max(1, p - 1))}
                  disabled={activePage === 1}
                >
                  <ChevronLeft size={16} />
                  Précédent
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {activePage} sur {Math.ceil(activeFighters.length / itemsPerPage)}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActivePage(p => Math.min(Math.ceil(activeFighters.length / itemsPerPage), p + 1))}
                  disabled={activePage === Math.ceil(activeFighters.length / itemsPerPage)}
                >
                  Suivant
                  <ChevronRight size={16} />
                </Button>
              </div>
            )}

            {activeFighters.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-muted-foreground text-lg">Aucun lutteur en lice trouvé</p>
              </motion.div>
            )}
          </motion.div>

            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default LutteursPage;
