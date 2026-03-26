import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "1Капиталь",
  description: "Выкуп коммерческой недвижимости до 50 млн ₽ за 3 дня",
  icons: {
    icon: [
      { url: './favicon.svg', sizes: '32x32' },
    ],
    apple: [
      { url: './favicon.svg', sizes: '180x180' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="icon" href="./favicon.svg" sizes="any" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
