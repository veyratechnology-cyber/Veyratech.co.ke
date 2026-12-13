import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Our Technology Consulting Team in Nairobi",
  description: "Contact VeyraTech, a technology consulting and software firm in Nairobi, Kenya, working with clients worldwide. Email, call or send a message and we will get back to you.",
  openGraph: { title: "Contact Our Technology Consulting Team | VeyraTech", description: "Contact VeyraTech, a technology consulting and software firm in Nairobi, Kenya, working with clients worldwide. Email, call or send a message and we will get back to you.", url: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
