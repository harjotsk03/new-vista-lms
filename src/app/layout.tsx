import type { Metadata } from "next"
import { Figtree } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { AppShell } from "@/components/layout/app-shell"
import { StoreProvider } from "@/components/layout/store-provider"
import "./globals.css"

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "New Vista Training",
  description: "Training & certification tracker — New Vista Society",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${figtree.variable} h-full`}>
      <body className="min-h-full font-sans antialiased">
        <TooltipProvider>
          <StoreProvider>
            <AppShell>{children}</AppShell>
          </StoreProvider>
          <Toaster position="top-right" richColors closeButton />
        </TooltipProvider>
      </body>
    </html>
  )
}
