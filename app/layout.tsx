// import type { Metadata } from "next";
// import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
// import "./globals.css";
// import Header from "./components/Header";

// const jakartaSans = Plus_Jakarta_Sans({
//   variable: "--font-jakarta",
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
// });

// const cormorant = Cormorant_Garamond({
//   variable: "--font-cormorant",
//   subsets: ["latin"],
//   weight: ["300", "400", "600"],
// });

// export const metadata: Metadata = {
//   title: "Cosmetic Store",
//   description: "Best beauty products",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html
//       lang="en"
//       className={`${jakartaSans.variable} ${cormorant.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col font-[family-name:var(--font-jakarta)]">
//         <Header />
//         <main className="flex-grow">
//           {children}
//         </main>
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "La Medix | A Family & Aesthetic Clinic",
  description:
    "Advanced hair transplant, dimple creation, and aesthetic skin care clinic.",
  icons: {
    icon: "/icons/logo1.jpg",
    shortcut: "/icons/logo1.jpg",
    apple: "/icons/logo1.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-jakarta)]">
        <Header />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}