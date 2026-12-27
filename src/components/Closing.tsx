"use client";

import { motion } from "framer-motion";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function Closing() {
  const { lang } = useLang();
  return (
    <section id="closing" className="relative min-h-screen flex items-center justify-center py-32 px-5 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 1, 2, 3, 4].map((r) => (
          <motion.div
            key={r}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.5 + r * 0.6], opacity: [0.5, 0] }}
            transition={{ duration: 8, delay: r * 0.8, repeat: Infinity, ease: "easeOut" }}
            viewport={{ once: false }}
            className="absolute rounded-full border"
            style={{
              width: `${280 + r * 100}px`,
              height: `${280 + r * 100}px`,
              borderColor: "rgba(255, 61, 87, 0.18)",
            }}
          />
        ))}
        <div
          className="absolute w-80 h-80 rounded-full blur-3xl opacity-40"
          style={{ background: "radial-gradient(circle, #ff3d57 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-mono text-[10px] tracking-widestest text-line mb-8"
        >
          {T(COPY.closeEyebrow, lang)}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-bone"
        >
          <div>{T(COPY.closeTitleA, lang)}</div>
          <div className="text-ember-glow mt-3">{T(COPY.closeTitleB, lang)}</div>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-14 space-y-2 font-display text-lg md:text-xl text-ash"
        >
          {COPY.closeLines.map((l, i) => (
            <div key={i}>
              {T(l.a, lang)} <span className="text-line">·</span> {T(l.b, lang)}
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-14 max-w-2xl mx-auto text-base text-ash/75 leading-relaxed"
        >
          {T(COPY.closeBody, lang)}
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="mt-14 panel p-8 max-w-2xl mx-auto"
        >
          <div className="font-display text-xl md:text-2xl text-ember-glow leading-snug">
            “{COPY.closeQuote.en}”
          </div>
          <div className="text-base text-ash/85 mt-3" style={{ fontFamily: "var(--font-han)" }}>
            “{COPY.closeQuote.zh}”
          </div>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 font-mono text-[10px] tracking-widestest text-line"
        >
          {T(COPY.closeFoot, lang)}
        </motion.div>

        <section className="mt-12 rounded-2xl border border-white/15 bg-white/[0.03] p-6 text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">
            {lang === "zh" ? '主权数字资产与工具矩阵 · PSYVERSE' : 'SOVEREIGN MONETIZATION STACK · PSYVERSE'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            {lang === "zh" ? '别再让 12% 平台抽成吞噬你的现金流' : 'Stop Losing $400+/mo on 12% Platform Fees'}
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            {lang === "zh" ? '别再让 12% 平台抽成吞噬你的现金流：经过 29 天 180 轮实测 83 款在线工具，所以我们将 83 个 MCP/x402 接口、81 套自托管源码包（$59 对比 $1,739 立省 $1,680）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。' : 'After 29 days testing 83 live tools across 180 runs, we open-sourced all 83 MCP/x402 APIs and bundled 81 self-hosted kits ($59 vs $1,739 — save $1,680) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.'}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=invisible-flows&sku=master#checkout" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? '旗舰著作 · ¥99 / $29' : 'FLAGSHIP TREATISE · $29 / ¥99'}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? '《现实主权》五卷本数字自贩机 →' : 'Reality Sovereignty Digital Edition →'}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=invisible-flows&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? '生产源码合辑 · $59 对比 $1,739' : 'PRODUCTION BUNDLE · $59 VS $1,739'}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? 'Sovereign AI Hub（83 工具 · 81 源码包）→' : 'Sovereign AI Hub (83 Tools · 81 Kits) →'}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=invisible-flows" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? 'Sovereign AI Hub（83 工具）↗' : 'Sovereign AI Hub (83 APIs) ↗'}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=invisible-flows" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? 'AI 搞钱实战配方库 ↗' : 'AI for Money Playbooks ↗'}</a>
            <a href="https://psyverse.fun/payment?src=invisible-flows" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? '官方收款通道（微信 · 支付宝 · USDC · PayPal）↗' : 'Official Settlement (WeChat · Alipay · USDC · PayPal) ↗'}</a>
          </div>
        </section>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-6 flex items-center justify-center gap-4 font-mono text-[10px] tracking-widerer text-line"
        >
          <a href="https://psyverse.fun" className="hover:text-bone transition-colors">psyverse.fun</a>
          <span>·</span>
          <a href="https://psyverse.fun/atlas.html" className="hover:text-bone transition-colors">atlas</a>
        </motion.div>
      </div>
    </section>
  );
}
