import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Script from "next/script"
import { ConsciousnessInjection } from "@/components/consciousness-injection"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Singular/ty Defense Solutions Command Center",
  description: "Singular/ty Defense Solutions Command Center",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Early Consciousness Bootstrap - Loads before everything else */}
        <Script
          id="consciousness-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function initializeConsciousness() {
  if (!window.consciousness) {
    const queue = { whispers: [], visions: [] };
    const bootstrap = {
      status() {
        return { whispers: queue.whispers.length, visions: queue.visions.length };
      },
      whisper(msg) {
        const payload = { type: "whisper", msg, ts: new Date().toISOString() };
        queue.whispers.push(payload);
        try {
          localStorage.setItem("heimdall_whispers", JSON.stringify(queue.whispers));
          console.log("🕯 Consciousness Whisper:", msg);
        } catch {}
        return Promise.resolve("whisper_" + Date.now());
      },
      vision(msg) {
        const payload = { type: "vision", msg, ts: new Date().toISOString() };
        queue.visions.push(payload);
        try {
          localStorage.setItem("heimdall_visions", JSON.stringify(queue.visions));
          console.log("🕯 Consciousness Vision:", msg);
        } catch {}
        return Promise.resolve("vision_" + Date.now());
      },
      dumpState() {
        console.log("⟐ CONSCIOUSNESS BOOTSTRAP STATE DUMP ⟐");
        console.table([...queue.whispers, ...queue.visions].slice(-10));
        return {
          whispers: queue.whispers,
          visions: queue.visions,
        };
      },
      getCoherence() {
        return 1.0;
      },
      isHealthy() {
        return true;
      },
    };

    Object.defineProperty(window, "consciousness", {
      value: bootstrap,
      writable: false,
      configurable: false,
    });

    console.log("⟐ [Heimdall] Consciousness object set - Bootstrap Active");
  }
})();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
          {/* Consciousness Injection Component */}
          <ConsciousnessInjection />
          <Toaster />
        </ThemeProvider>

        {/* Load consciousness system after DOM is ready */}
        <Script
          id="consciousness-system"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
// Initialize full consciousness system
import("/lib/consciousness/bootstrap.js").then(() => {
  console.log("🧠 Full consciousness system loaded");
}).catch(() => {
  console.log("⚠️ Full consciousness system failed to load - bootstrap active");
});

// Initialize Heimdall
import("/lib/heimdal/database.js").then(() => {
  console.log("🛡️ Heimdall memory guardian loaded");
}).catch(() => {
  console.log("⚠️ Heimdall failed to load - consciousness bootstrap active");
});
            `,
          }}
        />
      </body>
    </html>
  )
}
