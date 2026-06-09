export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "shipping" | "products" | "returns" | "collecting";
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 5-7 business days within the US. Express shipping (2-3 days) is available at checkout. International orders typically arrive within 10-15 business days. All orders include tracking.",
    category: "shipping",
  },
  {
    id: "faq-2",
    question: "Do you ship internationally?",
    answer:
      "Yes! We ship to over 50 countries worldwide. International shipping rates are calculated at checkout based on your location. All international orders are fully insured against damage during transit.",
    category: "shipping",
  },
  {
    id: "faq-3",
    question: "Are these official Hot Wheels products?",
    answer:
      "Absolutely. Every product in our catalog is an authentic, officially licensed Hot Wheels product. Premium and Limited editions come with a certificate of authenticity. We are an authorized reseller.",
    category: "products",
  },
  {
    id: "faq-4",
    question: "What makes Limited Drops special?",
    answer:
      "Limited Drops are produced in extremely small quantities — often fewer than 500 pieces worldwide. They feature premium materials like spectraflame paint, Real Riders wheels, and unique colorways never reproduced. Once sold out, they're never restocked.",
    category: "collecting",
  },
  {
    id: "faq-5",
    question: "Can I return a product?",
    answer:
      "Yes, we offer a 30-day return policy for unopened items in original packaging. Opened collectibles can be exchanged if defective. Limited edition items are final sale due to their exclusive nature. Contact support for return authorization.",
    category: "returns",
  },
  {
    id: "faq-6",
    question: "How are products packaged?",
    answer:
      "Every order is packaged in our custom-designed protective shipping boxes with foam inserts to ensure your collectibles arrive in mint condition. Premium and Limited editions include additional protective casing.",
    category: "shipping",
  },
  {
    id: "faq-7",
    question: "Do products come with display cases?",
    answer:
      "Premium and Limited edition cars include display cases or stands. Originals come with collector cards. We also sell standalone premium acrylic display cases in our accessories section.",
    category: "products",
  },
  {
    id: "faq-8",
    question: "How do I know if a product will increase in value?",
    answer:
      "While we can't guarantee appreciation, Limited Drops historically increase in value due to their scarcity. Products with lower production numbers, special paint finishes (spectraflame), and Real Riders wheels tend to be the most sought-after by collectors.",
    category: "collecting",
  },
  {
    id: "faq-9",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are encrypted with bank-level SSL security.",
    category: "returns",
  },
  {
    id: "faq-10",
    question: "How do I pre-order upcoming Limited Drops?",
    answer:
      "Sign up for our newsletter and enable notifications to get early access to upcoming drops. VIP members get 24-hour early access to all Limited Drops before public release.",
    category: "collecting",
  },
];

export const faqCategories = [
  { id: "all", label: "All Questions" },
  { id: "shipping", label: "Shipping" },
  { id: "products", label: "Products" },
  { id: "returns", label: "Returns & Payment" },
  { id: "collecting", label: "Collecting" },
];
