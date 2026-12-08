import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, MapPin, Search, Star, Swords } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import affrontementsService from "@/services/affrontementsService";
import lutteursService, { Lutteur } from "@/services/lutteursService";

type Status = "upcoming" | "live" | "finished";

interface Fight {
  id: number;
  date: string;
  phase: string;
  status: Status;
  fighter1: string;
  region1: string;
  fighter2: string;
  region2: string;
  winner: string | null;
}

const statusOf = (status: string): Status => {
  const value = status.toLowerCase();
  if (value.includes("cours") || value === "live") return "live";
  if (value.includes("termin") || value === "finished") return "finished";
  return "upcoming";
};

const statusBadge: Record<Status, { label: string; badge: string; accent: string }> = {
  live: { label: "En direct", badge: "bg-green-500 text-white", accent: "border-l-green-500" },
  upcoming: { label: "À venir", badge: "bg-white/10 text-white/60", accent: "border-l-white/20" },
  finished: { label: "Terminé", badge: "bg-yellow-500/15 text-yellow-300", accent: "border-l-yellow-500/70" },
};

const statusOrder: Record<Status, number> = { live: 0, upcoming: 1, finished: 2 };

const ChroniquesPage = () => {
  const [fights, setFights] = useState<Fight[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [affrontementsData, lutteursData] = await Promise.all([
          affrontementsService.getAffrontements(),
          lutteursService.getLutteurs(),
        ]);

        const lutteursMap: { [key: string]: Lutteur } = {};
        lutteursData.forEach((l) => {
          lutteursMap[l.id] = l;
        });

        const fightsList: Fight[] = affrontementsData.map((aff) => ({
          id: aff.id,
          date: new Date(aff.date).toLocaleDateString("fr-FR"),
          phase: aff.etape,
          status: statusOf(aff.status),
          fighter1: lutteursMap[aff.l1]?.nom || `Inconnu (ID: ${aff.l1})`,
          region1: lutteursMap[aff.l1]?.region || "",
          fighter2: lutteursMap[aff.l2]?.nom || `Inconnu (ID: ${aff.l2})`,
          region2: lutteursMap[aff.l2]?.region || "",
          winner: aff.vainqueur ? lutteursMap[aff.vainqueur]?.nom || `Inconnu (ID: ${aff.vainqueur})` : null,
        }));

        fightsList.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

        setFights(fightsList);
      } catch (error) {
        console.error("Erreur lors du chargement de l'historique:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredFights = useMemo(() => {
    return fights.filter((fight) => {
      const matchesSearch =
        searchTerm === "" ||
        fight.fighter1.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fight.fighter2.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPhase = phaseFilter === "all" || fight.phase === phaseFilter;
      const matchesStatus = statusFilter === "all" || fight.status === statusFilter;
      return matchesSearch && matchesPhase && matchesStatus;
    });
  }, [fights, searchTerm, phaseFilter, statusFilter]);

  const phases = useMemo(() => [...new Set(fights.map((f) => f.phase))], [fights]);

  const paginatedFights = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredFights.slice(start, start + itemsPerPage);
  }, [filteredFights, page]);

  const totalPages = Math.ceil(filteredFights.length / itemsPerPage);

  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase bg-gradient-to-r from-primary via-yellow-500 to-orange-500 bg-clip-text text-transparent mb-4">
              Historique
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tous les affrontements du Kokowa : terminés, en direct et à venir.
            </p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <Input
                    placeholder="Rechercher un lutteur..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setPage(1);
                    }}
                    className="pl-10 bg-white/5 border-white/15 text-foreground placeholder:text-white/40 focus-visible:ring-primary/40"
                  />
                </div>
                <Select
                  value={statusFilter}
                  onValueChange={(v) => {
                    setStatusFilter(v);
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="w-full sm:w-[180px] bg-white/5 border-white/15 text-foreground">
                    <SelectValue placeholder="Filtrer par statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="live">En direct</SelectItem>
                    <SelectItem value="upcoming">À venir</SelectItem>
                    <SelectItem value="finished">Terminé</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={phaseFilter}
                  onValueChange={(v) => {
                    setPhaseFilter(v);
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="w-full sm:w-[180px] bg-white/5 border-white/15 text-foreground">
                    <SelectValue placeholder="Filtrer par phase" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les phases</SelectItem>
                    {phases.map((phase) => (
                      <SelectItem key={phase} value={phase}>
                        {phase}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredFights.length === 0 ? (
                  <div className="text-center text-muted-foreground py-12 bg-white/5 rounded-xl border border-white/10">
                    Aucun affrontement trouvé
                  </div>
                ) : (
                  paginatedFights.map((fight, index) => (
                    <motion.div
                      key={fight.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`bg-white/[0.05] hover:bg-white/[0.08] rounded-xl border border-white/10 border-l-4 ${statusBadge[fight.status].accent} p-4 md:p-5 transition-colors`}
                    >
                      {/* Desktop view */}
                      <div className="hidden md:flex items-center justify-between gap-4">
                        <div className="flex w-36 shrink-0 items-center gap-3">
                          <Calendar size={16} className="text-orange-500" />
                          <span className="text-sm text-muted-foreground">{fight.date}</span>
                        </div>

                        <div className="flex flex-1 items-center justify-center gap-4">
                          <div className="text-center">
                            <div className="font-heading text-lg font-semibold text-foreground">{fight.fighter1}</div>
                            {false && fight.region1 && (
                              <div className="mt-0.5 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                                <MapPin size={11} /> {fight.region1}
                              </div>
                            )}
                          </div>
                          <Swords size={20} className="text-primary" />
                          <div className="text-center">
                            <div className="font-heading text-lg font-semibold text-foreground">{fight.fighter2}</div>
                            {false && fight.region2 && (
                              <div className="mt-0.5 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                                <MapPin size={11} /> {fight.region2}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          {fight.status === "finished" && fight.winner && (
                            <div className="flex items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5">
                              <Star size={16} className="fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold text-yellow-300">{fight.winner}</span>
                            </div>
                          )}
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusBadge[fight.status].badge}`}
                          >
                            {statusBadge[fight.status].label}
                          </span>
                          <span className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                            {fight.phase}
                          </span>
                        </div>
                      </div>

                      {/* Mobile view */}
                      <div className="space-y-3 md:hidden">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-orange-500" />
                            <span className="text-xs text-muted-foreground">{fight.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${statusBadge[fight.status].badge}`}
                            >
                              {statusBadge[fight.status].label}
                            </span>
                            <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                              {fight.phase}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <div>
                            <span className="font-heading font-semibold text-foreground">{fight.fighter1}</span>
                            {false && fight.region1 && (
                              <span className="ml-2 text-xs text-muted-foreground">{fight.region1}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Swords size={16} className="text-primary" />
                            <div className="h-px flex-1 bg-white/10"></div>
                          </div>
                          <div>
                            <span className="font-heading font-semibold text-foreground">{fight.fighter2}</span>
                            {false && fight.region2 && (
                              <span className="ml-2 text-xs text-muted-foreground">{fight.region2}</span>
                            )}
                          </div>
                        </div>

                        {fight.status === "finished" && fight.winner && (
                          <div className="flex w-fit items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5">
                            <Star size={14} className="fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold text-yellow-300">Vainqueur: {fight.winner}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {filteredFights.length > 0 && totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Page {page} sur {totalPages} ({filteredFights.length} résultat{filteredFights.length > 1 ? "s" : ""})
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                      <ChevronLeft size={16} />
                      Précédent
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                    >
                      Suivant
                      <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ChroniquesPage;
