import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, MapPin, Swords, User } from "lucide-react";
import Layout from "@/components/layout/Layout";
import affrontementsService, { Affrontement } from "@/services/affrontementsService";
import lutteursService, { Lutteur } from "@/services/lutteursService";

type Status = "live" | "upcoming" | "finished";

interface Match {
  id: number;
  phase: string;
  status: Status;
  name1: string;
  region1: string;
  likes1: number;
  name2: string;
  region2: string;
  likes2: number;
}

const statusOf = (status: string): Status => {
  const value = status.toLowerCase();
  if (value.includes("cours") || value === "live") return "live";
  if (value.includes("termin") || value === "finished") return "finished";
  return "upcoming";
};

const FighterPanel = ({
  name,
  region,
  likes,
  accent,
}: {
  name: string;
  region: string;
  likes: number;
  accent: "primary" | "gold";
}) => {
  const ringGradient = accent === "primary" ? "from-primary/40" : "from-gold/40";
  const textAccent = accent === "primary" ? "text-primary" : "text-gold";

  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br p-[3px] sm:h-28 sm:w-28 ${ringGradient} to-transparent`}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1413]">
          <User className={`h-7 w-7 sm:h-11 sm:w-11 ${textAccent}`} />
        </div>
      </div>

      <h3 className="mt-4 max-w-[12rem] break-words font-heading text-sm font-extrabold uppercase leading-[1.05] text-white [text-shadow:0_4px_14px_rgba(0,0,0,0.65)] sm:max-w-none sm:text-xl">
        {name}
      </h3>
      {false && region && (
        <p className={`mt-2 flex items-center justify-center gap-1 text-[9px] font-bold uppercase tracking-[.15em] sm:text-xs ${textAccent}`}>
          <MapPin size={10} />
          {region}
        </p>
      )}
      <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-white/80 sm:text-sm">
        <Heart size={13} className={`${textAccent} fill-current`} />
        {likes.toLocaleString()} likes
      </p>
    </div>
  );
};

const FeaturedMatch = ({ match }: { match: Match | undefined }) => {
  if (!match) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-[2rem] border border-dashed border-border bg-card/40 p-8 text-center">
        <Swords size={30} className="mb-4 text-gold" />
        <p className="font-heading text-xl font-semibold text-foreground">Aucun affrontement en cours</p>
        <p className="mt-2 text-sm text-muted-foreground">Le prochain combat apparaîtra ici dès son lancement.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/60"
    >
      {/* Fond diagonal + halos colorés par camp */}
      <div className="absolute inset-0 bg-[linear-gradient(160deg,hsl(150_15%_10%),hsl(150_15%_5%))]" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[radial-gradient(ellipse_at_20%_30%,hsl(var(--primary)/0.28),transparent_65%)]" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_80%_30%,hsl(var(--gold)/0.28),transparent_65%)]" />
      <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 sm:block" />

      {/* Ruban de phase */}
      <div className="relative flex justify-center pt-8 sm:pt-10">
        <span
          className="inline-flex items-center gap-2 bg-white px-7 py-2 font-heading text-[11px] font-extrabold uppercase tracking-[.25em] text-gray-900 shadow-lg sm:px-9 sm:py-2.5 sm:text-sm"
          style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
        >
          <Swords size={14} className="mr-2 inline text-primary" />
          {match.phase}
        </span>
      </div>

      {/* Combattants : en diagonale sur mobile (gauche puis droite), côte à côte au-delà */}
      <div className="relative flex flex-col gap-12 px-6 pb-12 pt-8 sm:grid sm:grid-cols-2 sm:items-start sm:gap-10 sm:px-16 sm:pb-14 sm:pt-10">
        <div className="flex justify-start sm:justify-center">
          <FighterPanel name={match.name1} region={match.region1} likes={match.likes1} accent="primary" />
        </div>
        <div className="flex justify-end sm:justify-center">
          <FighterPanel name={match.name2} region={match.region2} likes={match.likes2} accent="gold" />
        </div>
      </div>

      {/* Médaillon VS */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 sm:top-[40%]">
        <div className="relative flex items-center justify-center">
          <span className="absolute h-14 w-14 animate-ping rounded-full bg-primary/25 sm:h-20 sm:w-20" />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#0b1413] bg-gradient-to-br from-primary to-gold font-heading text-xs font-extrabold text-white shadow-xl sm:h-16 sm:w-16 sm:text-lg">
            VS
          </span>
        </div>
      </div>

      <div className="relative pb-6 text-center text-[10px] uppercase tracking-[.3em] text-white/30 sm:pb-8">
        Kokowa · Zinder · 2026
      </div>
    </motion.div>
  );
};

const LiveScorePage = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [phase, setPhase] = useState("Compétition 2026");

  const refresh = useCallback(async () => {
    try {
      const [fights, wrestlers] = await Promise.all([
        affrontementsService.getAffrontements(),
        lutteursService.getLutteurs(),
      ]);
      const byId = new Map<string, Lutteur>(wrestlers.map((w): [string, Lutteur] => [String(w.id), w]));
      const mapped: Match[] = fights.map((fight: Affrontement) => {
        const l1 = byId.get(String(fight.l1));
        const l2 = byId.get(String(fight.l2));
        return {
          id: fight.id,
          phase: fight.etape || "Compétition",
          status: statusOf(fight.status),
          name1: l1?.nom || `Participant ${fight.l1}`,
          region1: l1?.region || "",
          likes1: l1?.total_soutiens || 0,
          name2: l2?.nom || `Participant ${fight.l2}`,
          region2: l2?.region || "",
          likes2: l2?.total_soutiens || 0,
        };
      });
      setMatches(mapped);
      const live = mapped.find((match) => match.status === "live");
      setPhase(live?.phase || "En attente d'affrontement");
    } catch (error) {
      console.error("Erreur de mise à jour des scores", error);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), 15000);
    const onFocus = () => void refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [refresh]);

  const current = matches.find((match) => match.status === "live");

  return (
    <Layout>
      <div className="min-h-screen bg-background pb-20 pt-28 text-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <header className="mb-10 text-center sm:text-left">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[.3em] text-primary sm:justify-start">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Suivi en direct
            </div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-muted-foreground">
              Kokowa · Live score 2026
            </p>
            <h1 className="mt-1 font-heading text-4xl font-bold uppercase tracking-tight text-gold sm:text-6xl">
              {phase}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:mx-0 sm:text-base">
              L'affrontement actuel du Kokowa 2026, actualisé en temps réel.
            </p>
          </header>

          <section>
            <FeaturedMatch match={current} />
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default LiveScorePage;
