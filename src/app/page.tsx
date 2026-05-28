"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="large"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "الرئيسية",
          id: "#hero",
        },
        {
          name: "المنتجات",
          id: "#products",
        },
        "Features",
        "Testimonials",
        {
          name: "الميزات",
          id: "#features",
        },
        {
          name: "الشهادات",
          id: "#testimonials",
        },
        {
          name: "تواصل معنا",
          id: "#contact",
        },
      ]}
      brandName="الكرم للإلكترونيات"
      button={{
        text: "تسوق الآن",
        href: "#products",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="أفضل الإلكترونيات بأسعار لا تقبل المنافسة"
      description="اكتشف مجموعتنا الواسعة من الأجهزة الذكية والأدوات الحديثة التي تلبي جميع احتياجاتك."
      testimonials={[
        {
          name: "سارة أحمد",
          handle: "@sara.tech",
          testimonial: "تجربة تسوق ممتازة! جودة المنتجات رائعة وخدمة العملاء سريعة الاستجابة. أوصي بهم بشدة.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-smiley-business-male_23-2148479546.jpg",
        },
        {
          name: "علياء محمود",
          handle: "@ali.smart",
          testimonial: "المنتجات بالضبط كما وصفت، والتوصيل كان أسرع مما توقعت. بالتأكيد سأعود للشراء مرة أخرى.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-man_114579-78887.jpg",
        },
        {
          name: "خالد ناصر",
          handle: "@khaled.gear",
          testimonial: "أحببت التنوع الكبير في المنتجات والأسعار التنافسية. أفضل مكان لشراء الإلكترونيات في المنطقة.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-black-suit-makes-positive-sign_114579-15886.jpg",
        },
        {
          name: "ريم فهد",
          handle: "@reem.gadgets",
          testimonial: "سهولة في التصفح والدفع، وكل جهاز يعمل بكفاءة عالية. لقد كسبوا ولاء عميل جديد.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/muslim-woman-wearing-pink-sweater_273609-22144.jpg",
        },
        {
          name: "أحمد سعيد",
          handle: "@ahmed.connect",
          testimonial: "بحثي عن جهاز معين انتهى هنا. وجدته بسعر ممتاز وبجودة لم تخيب ظني. شكرًا لكم!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-business-man-outdoor_23-2148479594.jpg",
        },
      ]}
      tag="تكنولوجيا متقدمة"
      buttons={[
        {
          text: "تسوق الآن",
          href: "#products",
        },
        {
          text: "اكتشف المزيد",
          href: "#about",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/employee-composing-emails-laptop_482257-76379.jpg",
          alt: "سارة أحمد",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-young-man-taking-some-notes-notebook_140725-34750.jpg",
          alt: "علياء محمود",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-handsome-businessman_1262-21003.jpg",
          alt: "خالد ناصر",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-nuslim-woman-working-online-computer-cafe_1303-27623.jpg",
          alt: "ريم فهد",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-smiley-business-male_23-2148479546.jpg",
          alt: "أحمد عبد الله",
        },
      ]}
      avatarText="+100 عميل سعيد"
      imageSrc="http://img.b2bpic.net/free-photo/empty-pharmacy-counter-desk-equipped-with-shopping-basket-tablet-computer-waiting-customers-come-buy-medical-treatment-drugstore-filled-with-pharmaceutical-products_482257-62223.jpg"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072234.jpg",
          alt: "سماعات رأس لاسلكية عصرية",
        },
        {
          type: "text",
          text: "توصيل فائق السرعة لجميع الطلبات",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/friendly-senior-retail-business-owner-wearing-formal-suit-standing-clothing-store-against-black-friday-neon-banners-smiling-man-greeting-inviting-customers-buy-clothes-seasonal-sales_482257-72246.jpg",
          alt: "متجر إلكترونيات حديث وجذاب",
        },
        {
          type: "text-icon",
          text: "ضمان جودة على كل المنتجات",
          icon: ShieldCheck,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/abstract-blur-defocused-shopping-mall_1203-9508.jpg",
          alt: "شاشات عرض لأحدث التقنيات",
        },
        {
          type: "text",
          text: "خدمة عملاء 24/7",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="من نحن"
      title="الكرم للإلكترونيات: اختيارك الأول للجودة والابتكار"
      description="نقدم أحدث التقنيات وأفضل المنتجات الإلكترونية لتجربة تسوق لا مثيل لها."
      subdescription="نحن نؤمن بأن الإلكترونيات يجب أن تكون في متناول الجميع، ولذلك نسعى جاهدين لتقديم أفضل الأسعار مع الحفاظ على أعلى معايير الجودة."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-people-looking-computer_23-2149006927.jpg"
      mediaAnimation="opacity"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "دفع آمن وسهل",
          description: "استمتع بتجربة دفع سلسة وآمنة عبر خيارات دفع متعددة تناسب احتياجاتك.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-factor-authentication-confirmation_23-2152029087.jpg",
        },
        {
          title: "توصيل سريع وموثوق",
          description: "نضمن لك وصول منتجاتك بأسرع وقت ممكن وبأمان تام إلى عتبة دارك.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-signing-delivery_23-2148480378.jpg",
        },
        {
          title: "دعم فني على مدار الساعة",
          description: "فريق دعمنا الفني جاهز لمساعدتك في أي وقت، لضمان رضاك التام.",
          imageSrc: "http://img.b2bpic.net/free-photo/connect-overlay-word-young-people_53876-64947.jpg",
        },
      ]}
      title="لماذا تختار الكرم للإلكترونيات؟"
      description="نلتزم بتقديم تجربة تسوق متميزة لعملائنا."
      tag="مميزاتنا"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "هاتف ذكي متطور",
          price: "2500 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/set-various-digital-devices_23-2147864697.jpg",
          imageAlt: "هاتف ذكي متطور",
        },
        {
          id: "p2",
          name: "لابتوب ألعاب عالي الأداء",
          price: "5800 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-office-design-with-glowing-computer-equipment-generated-by-ai_188544-27947.jpg",
          imageAlt: "لابتوب ألعاب عالي الأداء",
        },
        {
          id: "p3",
          name: "سماعات رأس لاسلكية",
          price: "450 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/fitness-girl-with-wireless-headphones_1385-417.jpg",
          imageAlt: "سماعات رأس لاسلكية",
        },
        {
          id: "p4",
          name: "ساعة ذكية للمراقبة الصحية",
          price: "700 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-photo-young-attractive-woman-warm-blue-fashionable-suit-wearing-virtual-reality-glasses-white_343596-3340.jpg",
          imageAlt: "ساعة ذكية للمراقبة الصحية",
        },
        {
          id: "p5",
          name: "تلفاز ذكي 4K الترا HD",
          price: "3500 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/neoclassical-style-interior-design-with-decor-furnishings_23-2151199423.jpg",
          imageAlt: "تلفاز ذكي 4K الترا HD",
        },
        {
          id: "p6",
          name: "سماعة بلوتوث محمولة",
          price: "180 درهم",
          imageSrc: "http://img.b2bpic.net/free-photo/company-friends-having-fun-together-park-listening-music_285396-11157.jpg",
          imageAlt: "سماعة بلوتوث محمولة",
        },
      ]}
      title="اكتشف أحدث المنتجات"
      description="تصفح مجموعتنا المختارة من الأجهزة الإلكترونية عالية الجودة."
      tag="منتجاتنا"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100K+",
          title: "عميل سعيد",
          items: [
            "خبرة تزيد عن 5 سنوات في السوق",
            "رضا العملاء هو أولويتنا القصوى",
            "جودة مضمونة لجميع المنتجات",
          ],
        },
        {
          id: "m2",
          value: "500+",
          title: "منتج فريد",
          items: [
            "أكبر تشكيلة من الإلكترونيات",
            "نقدم أحدث التقنيات العالمية",
            "تحديثات مستمرة للمخزون",
          ],
        },
        {
          id: "m3",
          value: "99.9%",
          title: "رضا العملاء",
          items: [
            "تقييمات إيجابية عالية",
            "دعم فني فعال وسريع",
            "خدمات ما بعد البيع ممتازة",
          ],
        },
      ]}
      title="نجاح مبني على الثقة"
      description="نفخر بالإنجازات التي حققناها بفضل دعم عملائنا."
      tag="أرقامنا تتحدث"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "فاطمة الزهراء",
          date: "10 يوليو 2023",
          title: "منتجات مذهلة وخدمة لا تُصدق!",
          quote: "لقد فوجئت بجودة المنتجات وسرعة التوصيل. فريق الدعم كان متعاونًا للغاية. بالتأكيد سأشتري منهم مرة أخرى.",
          tag: "تجربة عميل",
          avatarSrc: "http://img.b2bpic.net/free-photo/muslim-woman-listening-music-headphones_23-2148201779.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/headshot-lovely-dark-skinned-arabian-woman-keeps-hand-gently-near-face-smiles-broadly-looks-straightly-camera_273609-27052.jpg",
        },
        {
          id: "t2",
          name: "محمد العلي",
          date: "22 يونيو 2023",
          title: "أفضل متجر إلكترونيات على الإطلاق!",
          quote: "الأسعار تنافسية للغاية ومجموعة المنتجات واسعة. وجدت كل ما أحتاجه بسهولة. شكرًا الكرم للإلكترونيات!",
          tag: "جودة وسعر",
          avatarSrc: "http://img.b2bpic.net/free-photo/closeup-young-hispanic-man-casuals-studio_662251-600.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-posing-medium-shot_23-2149915893.jpg",
        },
        {
          id: "t3",
          name: "ليلى سعيد",
          date: "05 أغسطس 2023",
          title: "احترافية في كل خطوة",
          quote: "من لحظة تصفحي للموقع حتى استلام المنتج، كل شيء كان احترافيًا. التعبئة ممتازة والجودة فاقت توقعاتي.",
          tag: "خدمة مميزة",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-confident-muslim-business-lady-posing-outside_74855-1966.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/muslim-business-woman-working-computer-cafe_1303-27621.jpg",
        },
        {
          id: "t4",
          name: "يوسف الحارثي",
          date: "18 مايو 2023",
          title: "أجهزة حديثة بأسعار معقولة",
          quote: "كنت أبحث عن أحدث التقنيات ولكن بأسعار لا تكسر الميزانية. هذا المتجر قدم لي أفضل الخيارات.",
          tag: "تقنية متوفرة",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2148243624.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-successful-businessman-posing-outside_74855-2003.jpg",
        },
        {
          id: "t5",
          name: "نور الدين",
          date: "01 سبتمبر 2023",
          title: "تجربة شراء سلسة وفعالة",
          quote: "الموقع سهل الاستخدام وعملية الشراء سريعة جدًا. شحن مجاني وسريع، ماذا يمكنني أن أطلب أكثر؟",
          tag: "شراء فعال",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-man-with-headphones_23-2149915902.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-diverse-business-group-watching-discussing-content_74855-1247.jpg",
        },
      ]}
      title="قصص نجاح عملائنا"
      description="تقييمات حقيقية من عملائنا السعداء."
      tag="ماذا يقول عملاؤنا"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "ما هي طرق الدفع المتاحة؟",
          content: "نقبل الدفع عبر بطاقات الائتمان (فيزا وماستركارد)، الدفع عند الاستلام، والتحويل البنكي.",
        },
        {
          id: "q2",
          title: "كم يستغرق التوصيل؟",
          content: "عادة ما يستغرق التوصيل من 3 إلى 5 أيام عمل داخل المدن الرئيسية. قد تستغرق المناطق النائية وقتًا أطول.",
        },
        {
          id: "q3",
          title: "هل يمكنني إرجاع المنتج إذا لم يعجبني؟",
          content: "نعم، يمكنك إرجاع المنتج خلال 7 أيام من تاريخ الاستلام بشرط أن يكون في حالته الأصلية.",
        },
        {
          id: "q4",
          title: "هل تقدمون ضمانًا على المنتجات؟",
          content: "جميع منتجاتنا تأتي مع ضمان المصنع الرسمي، وتختلف مدة الضمان حسب نوع المنتج.",
        },
        {
          id: "q5",
          title: "كيف يمكنني تتبع طلبي؟",
          content: "بعد إتمام الشراء، ستتلقى رسالة بريد إلكتروني تحتوي على رقم التتبع ورابط لمتابعة حالة طلبك.",
        },
      ]}
      title="إجابات لاستفساراتكم"
      description="نجيب على أكثر الأسئلة شيوعًا لمساعدتك."
      tag="الأسئلة الشائعة"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="تواصل معنا اليوم وابدأ رحلتك مع الكرم للإلكترونيات!"
      buttons={[
        {
          text: "تواصل الآن",
          href: "#",
        },
        {
          text: "ارسل بريدًا إلكترونيًا",
          href: "mailto:info@alkaramelectronics.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="الكرم للإلكترونيات"
      leftLink={{
        text: "الخصوصية",
        href: "#",
      }}
      rightLink={{
        text: "الشروط",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
