import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Layout from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Qu'est-ce que le Kokowa ?",
    answer:
      "Le Kokowa est la lutte traditionnelle nigérienne, un sport ancestral pratiqué depuis des siècles. C'est un symbole de force, d'honneur et de fierté nationale qui rassemble toutes les régions du Niger.",
  },
  {
    question: "Qu'est-ce que le Live Score ?",
    answer:
      "Le Live Score met en avant l'affrontement en cours : les deux lutteurs face à face, leur région et le nombre de likes reçus par chacun, actualisés automatiquement pendant la compétition.",
  },
  {
    question: "Où puis-je voir l'historique des combats ?",
    answer:
      "La page Historique regroupe tous les affrontements du Kokowa : terminés, en direct et à venir, avec une recherche par lutteur et des filtres par statut ou par phase.",
  },
  {
    question: "Comment soutenir un lutteur ?",
    answer:
      "Sur la page Lutteurs, cliquez sur le cœur 'J'aime mon lutteur' pour lui montrer votre soutien instantanément. C'est immédiat, sans information supplémentaire à fournir.",
  },
  {
    question: "Comment envoyer une récompense à un lutteur ?",
    answer:
      "Depuis sa carte sur la page d'accueil, cliquez sur 'Gratifier', choisissez un montant prédéfini ou personnalisé. Le paiement se fait via les services de mobile money disponibles au Niger.",
  },
  {
    question: "Quand se déroule le Sabre National ?",
    answer:
      "La 47ème édition du Sabre National se tiendra à Zinder en 2026. Les dates exactes et le programme complet seront annoncés prochainement sur cette plateforme.",
  },
];

const FAQPage = () => {
  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase text-foreground mb-4">
              Questions Fréquentes
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur Kokowa 2026
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-card border border-border rounded-xl overflow-hidden px-6"
                  >
                    <AccordionTrigger className="font-heading text-left text-foreground hover:text-primary hover:no-underline py-5 text-base md:text-lg">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 text-base leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-4">
              Vous n'avez pas trouvé la réponse à votre question ?
            </p>
            <motion.a
              href="mailto:iman@iman.ne"
              whileTap={{ scale: 0.95 }}
              className="inline-block btn-hero-primary px-8 py-4"
            >
              Contactez-nous
            </motion.a>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default FAQPage;
