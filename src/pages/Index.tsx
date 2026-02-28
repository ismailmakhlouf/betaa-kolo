import { motion } from "framer-motion";
import { Users, DollarSign, Scale, FileText, Sparkles, MessageCircle, Shield, Zap, Globe, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveDemo from "@/components/InteractiveDemo";
import mascot from "@/assets/mascot.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { lang, setLang, t, dir } = useLanguage();

  const features = [
    { icon: <Users className="w-7 h-7" />, title: t.featureHr, desc: t.featureHrDesc, color: "from-primary/20 to-primary/5" },
    { icon: <DollarSign className="w-7 h-7" />, title: t.featureFinance, desc: t.featureFinanceDesc, color: "from-secondary/20 to-secondary/5" },
    { icon: <Scale className="w-7 h-7" />, title: t.featureLegal, desc: t.featureLegalDesc, color: "from-primary/15 to-secondary/10" },
    { icon: <FileText className="w-7 h-7" />, title: t.featureReports, desc: t.featureReportsDesc, color: "from-secondary/15 to-primary/10" },
  ];

  const perks = [
    { icon: <MessageCircle className="w-5 h-5" />, text: t.perk1 },
    { icon: <Shield className="w-5 h-5" />, text: t.perk2 },
    { icon: <Zap className="w-5 h-5" />, text: t.perk3 },
    { icon: <Globe className="w-5 h-5" />, text: t.perk4 },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" dir={dir}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={mascot} alt="بتاع كلو" className="w-9 h-9" />
            <span className="text-xl font-black text-foreground">بتاع كلو</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">{t.navFeatures}</Button>
            <Button variant="ghost" size="sm">{t.navPricing}</Button>
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-xl font-bold text-xs border-primary/30"
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            >
              <Languages className="w-4 h-4" />
              {lang === "ar" ? "EN" : "عربي"}
            </Button>
            <Button size="sm" className="font-bold rounded-xl">{t.navCta}</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: dir === "rtl" ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className={`flex-1 text-center ${dir === "rtl" ? "lg:text-right" : "lg:text-left"}`}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary-foreground rounded-full px-4 py-1.5 text-sm font-bold mb-6 border border-primary/20"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-foreground">{t.heroAiBadge}</span>
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                <span className="text-foreground">{t.heroTitle1}</span>
                <br />
                <span className="text-primary">{t.heroTitle2}</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg mb-8 mx-auto lg:mx-0">
                {t.heroDesc}
              </p>

              <div className={`flex flex-wrap gap-3 justify-center ${dir === "rtl" ? "lg:justify-start" : "lg:justify-start"}`}>
                <Button size="lg" className="font-bold rounded-xl text-base px-8 shadow-lg shadow-primary/25">
                  {t.heroCta}
                </Button>
                <Button size="lg" variant="outline" className="font-bold rounded-xl text-base px-8" asChild>
                  <a href="#demo">{t.heroDemo}</a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="flex-shrink-0"
            >
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
                <img src={mascot} alt="بتاع كلو - المساعد الذكي" className="relative w-56 h-56 md:w-72 md:h-72 drop-shadow-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Perks strip */}
      <section className="border-y border-border bg-card/50 py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-8">
          {perks.map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-muted-foreground text-sm font-semibold"
            >
              <span className="text-primary">{perk.icon}</span>
              {perk.text}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-3 text-foreground">{t.featuresTitle}</h2>
            <p className="text-muted-foreground text-lg">{t.featuresDesc}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/60 overflow-hidden group">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 text-foreground group-hover:scale-110 transition-transform`}>
                      {f.icon}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{f.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section id="demo" className="py-20 px-4 bg-gradient-to-b from-card/50 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-1.5 text-sm font-bold mb-4 border border-secondary/20 text-foreground">
              <Sparkles className="w-4 h-4 text-secondary" />
              {t.demoLabel}
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-3 text-foreground">{t.demoTitle}</h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">{t.demoDesc}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <InteractiveDemo />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center bg-gradient-to-br from-primary/10 via-card to-secondary/10 rounded-3xl p-10 border border-primary/20"
        >
          <img src={mascot} alt="بتاع كلو" className="w-20 h-20 mx-auto mb-4" />
          <h2 className="text-3xl font-black mb-3 text-foreground">{t.ctaTitle}</h2>
          <p className="text-muted-foreground mb-6">{t.ctaDesc}</p>
          <Button size="lg" className="font-bold rounded-xl text-base px-10 shadow-lg shadow-primary/25">{t.ctaBtn}</Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={mascot} alt="بتاع كلو" className="w-7 h-7" />
            <span className="font-bold text-foreground">بتاع كلو</span>
            <span className="text-xs text-muted-foreground">© ٢٠٢٦</span>
          </div>
          <p className="text-xs text-muted-foreground">{t.footerMade}</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
