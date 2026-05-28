import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'الكرم للإلكترونيات - متجر الأجهزة الذكية والأدوات الحديثة',
  description: 'اكتشف أحدث الإلكترونيات بأسعار تنافسية. هواتف ذكية، لابتوبات، ساعات ذكية، وغيرها. جودة مضمونة وتوصيل سريع.',
  keywords: ["إلكترونيات، متجر، أجهزة ذكية، هواتف، لابتوبات، ساعات ذكية، تسوق أونلاين، أسعار تنافسية"],
  openGraph: {
    "title": "الكرم للإلكترونيات - متجر الأجهزة الذكية والأدوات الحديثة",
    "description": "اكتشف أحدث الإلكترونيات بأسعار تنافسية. هواتف ذكية، لابتوبات، ساعات ذكية، وغيرها. جودة مضمونة وتوصيل سريع.",
    "url": "https://www.alkaramelectronics.com",
    "siteName": "الكرم للإلكترونيات",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/empty-pharmacy-counter-desk-equipped-with-shopping-basket-tablet-computer-waiting-customers-come-buy-medical-treatment-drugstore-filled-with-pharmaceutical-products_482257-62223.jpg",
        "alt": "شاشة عرض لمنتجات الكرم للإلكترونيات"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "الكرم للإلكترونيات - متجر الأجهزة الذكية والأدوات الحديثة",
    "description": "اكتشف أحدث الإلكترونيات بأسعار تنافسية. هواتف ذكية، لابتوبات، ساعات ذكية، وغيرها. جودة مضمونة وتوصيل سريع.",
    "images": [
      "http://img.b2bpic.net/free-photo/empty-pharmacy-counter-desk-equipped-with-shopping-basket-tablet-computer-waiting-customers-come-buy-medical-treatment-drugstore-filled-with-pharmaceutical-products_482257-62223.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
