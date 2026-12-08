import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import Layout from "@/components/layout/Layout";
import image1 from "@/assets/Image1.jpg";
import image2 from "@/assets/Image2.jpg";
import image3 from "@/assets/Image3.png";

interface Article {
  image: string;
  tag: string;
  date: string;
  title: string;
  paragraphs: string[];
  bulletsIntro?: string;
  bullets?: string[];
  highlight?: string;
}

const articles: Article[] = [
  {
    image: image1,
    tag: "Communiqué officiel",
    date: "1er décembre 2026",
    title: "80 lutteurs. Un seul Sabre. De nouvelles règles.",
    paragraphs: [
      "La 47ᵉ édition de la Kokowa s'ouvre à Zinder sous un nouveau code. En Conseil des Ministres du 1er décembre, le Ministre de la Jeunesse, des Sports et de la Culture a confirmé que l'organisation, la logistique et la sécurité sont prêtes.",
    ],
    bulletsIntro: "Ce qui change cette année :",
    bullets: [
      "Les lutteurs ne défendent plus leur région, chacun combat en son nom, en lutteur national",
      "Le plateau passe de 128 à 80 lutteurs, pour des combats plus disputés",
      "Le tournoi gagne en rythme et en encadrement",
    ],
    highlight: "Les règles évoluent, l'esprit de l'arène ne change pas. Rendez-vous sur le sable de Zinder — Zinder : 22 – 27 décembre 2026",
  },
  {
    image: image2,
    tag: "Partenariat",
    date: "Kokowa · Zinder 2026",
    title: "KOKOWA ZINDER 2026",
    paragraphs: [
      "Après Tahoua 2025, saluée par le Ministère, IMAN accompagne pour la 3ᵉ année le Sabre National.",
    ],
    highlight: "50 ans d'héritage. Une nouvelle ère.",
  },
  {
    image: image3,
    tag: "Cérémonie officielle",
    date: "27 novembre 2026",
    title: "Sabre National Kokowa Zinder 2026 : c'est parti pour la 47ᵉ édition !",
    paragraphs: [
      "Un nouveau code pour une nouvelle ère fondée sur un héritage de 50 ans.",
      "Ce vendredi 27 novembre 2026, le Centre International de Conférences Mahatmat Gandhi a accueilli la cérémonie officielle d'installation du Comité National d'Organisation.",
      "Placée sous le haut patronage de Monsieur Sidi Mohamed Almahmoud, Ministre de la Jeunesse, des Sports et de la Culture, la cérémonie a également été l'occasion de distinguer les partenaires de la 46ᵉ édition, dont la participation a contribué au succès de l'édition.",
      "Une mention spéciale aux influenceurs, artisans d'une montée en puissance de notre sport roi !",
    ],
    highlight: "Rendez-vous à Zinder pour ce nouveau chapitre placé sous le signe du Patriotisme, de l'Unité Nationale et de la Refondation.",
  },
];

const ActualitesPage = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-background pb-16 pt-24 text-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="mb-4 bg-gradient-to-r from-primary via-yellow-500 to-orange-500 bg-clip-text font-heading text-4xl font-bold uppercase text-transparent md:text-5xl">
              Actualités
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Les dernières annonces officielles autour du Sabre National Kokowa, Zinder 2026.
            </p>
          </motion.div>

          <div className="mx-auto max-w-6xl space-y-10">
            {articles.map((article, index) => {
              const reversed = index % 2 === 1;
              return (
                <motion.article
                  key={article.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05]"
                >
                  <div className={`flex flex-col md:flex-row ${reversed ? "md:flex-row-reverse" : ""}`}>
                    <div className="flex h-64 items-center justify-center bg-black/30 md:h-auto md:w-1/2 md:min-h-[26rem]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:p-8 md:w-1/2 md:p-10">
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                          {article.tag}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar size={13} /> {article.date}
                        </span>
                      </div>

                      <h2 className="mb-4 font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl">
                        {article.title}
                      </h2>

                      <div className="space-y-3 leading-relaxed text-muted-foreground">
                        {article.paragraphs.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>

                      {article.bullets && (
                        <div className="mt-4">
                          {article.bulletsIntro && (
                            <p className="mb-2 font-semibold text-foreground">{article.bulletsIntro}</p>
                          )}
                          <ul className="space-y-2">
                            {article.bullets.map((bullet, i) => (
                              <li key={i} className="flex gap-2 text-muted-foreground">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {article.highlight && (
                        <p className="mt-5 font-heading font-bold text-gold">{article.highlight}</p>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ActualitesPage;
