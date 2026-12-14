import { pageMetadata } from "@/lib/metadata";
import { SiteProvider, SiteShell } from "@/components/site-shell";
import "./globals.css";
import "./details.css";
import "./visual-upgrade.css";
import "./legibility.css";
import "./language-switch.css";
import "./refinements.css";

export const metadata = {
  ...pageMetadata(
    "AI Engineering & Systems · AI 工程与系统实践",
    "LLM post-training, medical AI agents and developer tools. 电子科技大学本科生，专注大模型后训练、医疗 AI 智能体与开发者工具。",
  ),
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteProvider>
          <SiteShell>{children}</SiteShell>
        </SiteProvider>
      </body>
    </html>
  );
}
