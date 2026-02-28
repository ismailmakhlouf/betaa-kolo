import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, ChevronLeft, Download, Users, DollarSign, Scale, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import mascot from "@/assets/mascot.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { exportBudgetReport } from "@/lib/excelExport";
import { budgetData, revenueData, deptDistribution } from "@/lib/dummyData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  chart?: "budget" | "revenue" | "departments";
  showExport?: boolean;
};

const CHART_COLORS = ["hsl(36, 85%, 55%)", "hsl(174, 55%, 38%)", "hsl(25, 30%, 35%)", "hsl(36, 60%, 70%)", "hsl(174, 40%, 55%)"];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

const quickPrompts = {
  ar: [
    { label: "🧑‍💼 ورّيني بيانات الموظفين", icon: <Users className="w-4 h-4" />, prompt: "ورّيني كشف الموظفين مع الرواتب والأقسام" },
    { label: "💰 تقرير الميزانية السنوية", icon: <DollarSign className="w-4 h-4" />, prompt: "عايز تقرير الميزانية السنوية لسنة 2026 بالتفصيل عشان أقدمه للجهات الرسمية" },
    { label: "⚖️ راجع عقد شراكة", icon: <Scale className="w-4 h-4" />, prompt: "عندي عقد شراكة جديد محتاج تراجعه وتقولي لو فيه مشاكل" },
    { label: "📊 تحليل الإيرادات", icon: <FileText className="w-4 h-4" />, prompt: "عايز تحليل الإيرادات والمصروفات للربع الأول 2026" },
  ],
  en: [
    { label: "🧑‍💼 Show Employee Data", icon: <Users className="w-4 h-4" />, prompt: "Show me the employee list with salaries and departments" },
    { label: "💰 Annual Budget Report", icon: <DollarSign className="w-4 h-4" />, prompt: "I need the annual budget report for 2026 in detail to submit to authorities" },
    { label: "⚖️ Review Partnership Contract", icon: <Scale className="w-4 h-4" />, prompt: "I have a new partnership contract that needs review for any issues" },
    { label: "📊 Revenue Analysis", icon: <FileText className="w-4 h-4" />, prompt: "I need a revenue and expenses analysis for Q1 2026" },
  ],
};

function detectChart(text: string): Message["chart"] {
  const lower = text.toLowerCase();
  if (lower.includes("ميزانية") || lower.includes("budget")) return "budget";
  if (lower.includes("إيراد") || lower.includes("revenue") || lower.includes("ربح") || lower.includes("profit")) return "revenue";
  if (lower.includes("موظف") || lower.includes("employee") || lower.includes("قسم") || lower.includes("department")) return "departments";
  return undefined;
}

function detectExport(text: string): boolean {
  const lower = text.toLowerCase();
  return lower.includes("ميزانية") || lower.includes("budget") || lower.includes("تقرير") || lower.includes("report") || lower.includes("جهات") || lower.includes("authorities");
}

const ChartRenderer = ({ type }: { type: "budget" | "revenue" | "departments" }) => {
  if (type === "budget") {
    return (
      <div className="bg-background/80 rounded-xl p-3 border border-border my-2">
        <p className="text-xs font-bold text-foreground mb-2">📊 الميزانية السنوية 2026</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={budgetData.slice(0, 6)} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <XAxis dataKey="categoryAr" tick={{ fontSize: 9, fill: "hsl(25, 15%, 45%)" }} />
            <YAxis tick={{ fontSize: 9, fill: "hsl(25, 15%, 45%)" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} />
            <Bar dataKey="annual" fill="hsl(36, 85%, 55%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  if (type === "revenue") {
    return (
      <div className="bg-background/80 rounded-xl p-3 border border-border my-2">
        <p className="text-xs font-bold text-foreground mb-2">📈 الإيرادات vs المصروفات</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={revenueData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <XAxis dataKey="monthAr" tick={{ fontSize: 10, fill: "hsl(25, 15%, 45%)" }} />
            <YAxis tick={{ fontSize: 9, fill: "hsl(25, 15%, 45%)" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} />
            <Line type="monotone" dataKey="revenue" stroke="hsl(174, 55%, 38%)" strokeWidth={2} name="الإيرادات" />
            <Line type="monotone" dataKey="expenses" stroke="hsl(0, 84%, 60%)" strokeWidth={2} name="المصروفات" />
            <Line type="monotone" dataKey="profit" stroke="hsl(36, 85%, 55%)" strokeWidth={2} name="الربح" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }
  if (type === "departments") {
    return (
      <div className="bg-background/80 rounded-xl p-3 border border-border my-2">
        <p className="text-xs font-bold text-foreground mb-2">👥 توزيع الموظفين حسب القسم</p>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie data={deptDistribution} dataKey="count" nameKey="nameAr" cx="50%" cy="50%" outerRadius={65} label={({ nameAr, count }) => `${nameAr} (${count})`}>
              {deptDistribution.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => `${v} موظف`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }
  return null;
};

const InteractiveDemo = () => {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content: lang === "ar"
        ? "أهلاً يا باشا! 👋 أنا بتاع كلو، مساعدك الشخصي لكل حاجة في الشغل.\n\nعندي ملفات HR والمالية جاهزة - اسألني أي حاجة أو اختار من الأزرار تحت! 💪"
        : "Hey there! 👋 I'm Bta' Kolo, your personal assistant for everything at work.\n\nI have HR and Finance files ready — ask me anything or pick from the buttons below! 💪",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    if (isLoading) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    let assistantContent = "";
    const chartType = detectChart(text);
    const showExport = detectExport(text);

    try {
      const apiMessages = newMessages.map((m) => ({ role: m.role, content: m.content }));
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!resp.ok || !resp.body) {
        throw new Error("Stream failed");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") { streamDone = true; break; }
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant" && last.id === -1) {
                  return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantContent } : m);
                }
                return [...prev, { id: -1, role: "assistant", content: assistantContent }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      // Finalize with chart and export
      setMessages((prev) => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (updated[lastIdx]?.role === "assistant") {
          updated[lastIdx] = { ...updated[lastIdx], id: Date.now(), chart: chartType, showExport };
        }
        return updated;
      });
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== -1),
        { id: Date.now(), role: "assistant", content: lang === "ar" ? "عذراً، حصل مشكلة. جرّب تاني! 😅" : "Sorry, something went wrong. Try again! 😅" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 0,
        role: "assistant",
        content: lang === "ar"
          ? "أهلاً يا باشا! 👋 أنا بتاع كلو، مساعدك الشخصي لكل حاجة في الشغل.\n\nعندي ملفات HR والمالية جاهزة - اسألني أي حاجة أو اختار من الأزرار تحت! 💪"
          : "Hey there! 👋 I'm Bta' Kolo, your personal assistant for everything at work.\n\nI have HR and Finance files ready — ask me anything or pick from the buttons below! 💪",
      },
    ]);
  };

  const prompts = quickPrompts[lang];
  const showQuickPrompts = messages.length <= 1;

  return (
    <div className="w-full max-w-2xl mx-auto" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="rounded-2xl border-2 border-primary/30 bg-card shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-l from-primary/20 to-secondary/20 px-4 py-3 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-3">
            <img src={mascot} alt="بتاع كلو" className="w-10 h-10 rounded-full border-2 border-primary" />
            <div>
              <h3 className="font-bold text-foreground text-sm">بتاع كلو</h3>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                {lang === "ar" ? "متصل - ذكاء اصطناعي حقيقي" : "Online - Real AI"}
              </span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs gap-1">
            <ChevronLeft className="w-3 h-3" />
            {lang === "ar" ? "من الأول" : "Reset"}
          </Button>
        </div>

        {/* Chat Area */}
        <div ref={chatRef} className="h-[450px] overflow-y-auto p-4 space-y-4 bg-background/50">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === "user" ? (lang === "ar" ? "justify-start" : "justify-end") : (lang === "ar" ? "justify-end" : "justify-start")}`}
              >
                <div className="max-w-[90%] space-y-2">
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-card border border-border rounded-bl-sm"
                    }`}
                  >
                    <div className="prose prose-sm max-w-none dark:prose-invert [&_table]:text-xs [&_table]:w-full [&_th]:bg-muted/50 [&_th]:px-2 [&_th]:py-1 [&_td]:px-2 [&_td]:py-1 [&_tr]:border-b [&_tr]:border-border">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                  {msg.chart && <ChartRenderer type={msg.chart} />}
                  {msg.showExport && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                      <Button size="sm" variant="outline" className="gap-2 text-xs rounded-xl border-primary/30 hover:bg-primary/10" onClick={exportBudgetReport}>
                        <Download className="w-3.5 h-3.5" />
                        {lang === "ar" ? "📥 حمّل التقرير Excel" : "📥 Download Excel Report"}
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`flex ${lang === "ar" ? "justify-end" : "justify-start"}`}>
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="chat-bubble-typing"><span /><span /><span /></div>
              </div>
            </motion.div>
          )}

          {showQuickPrompts && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-2 pt-2">
              {prompts.map((p, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  onClick={() => sendMessage(p.prompt)}
                  className="text-xs px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/20 hover:border-primary/40 transition-all font-semibold hover:scale-105 active:scale-95"
                >
                  {p.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border p-3 bg-card/50">
          <div className="flex gap-2">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(inputValue)}
              placeholder={lang === "ar" ? "اسأل أي حاجة عن HR أو المالية..." : "Ask anything about HR or Finance..."}
              className="flex-1 bg-background rounded-xl px-4 py-2.5 text-sm border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
              disabled={isLoading}
            />
            <Button size="icon" onClick={() => sendMessage(inputValue)} className="rounded-xl shrink-0" disabled={isLoading || !inputValue.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" /> {lang === "ar" ? "ذكاء اصطناعي حقيقي مع بيانات تجريبية" : "Real AI with demo data"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;
