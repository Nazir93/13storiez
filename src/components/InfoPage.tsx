import type { Metadata } from "next";
import Link from "next/link";

type InfoPageProps = {
  title: string;
  description: string;
  body: string[];
};

export function buildInfoMetadata(title: string, description: string): Metadata {
  return {
    title: `${title} — ARSHAEVY`,
    description,
  };
}

export default function InfoPage({ title, description, body }: InfoPageProps) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
        ARSHAEVY
      </p>
      <h1 className="text-3xl font-semibold mb-3">{title}</h1>
      <p className="text-gray-600 mb-8">{description}</p>
      <div className="space-y-4 text-gray-800 leading-relaxed">
        {body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <Link href="/" className="inline-block mt-10 underline text-sm">
        На главную
      </Link>
    </main>
  );
}
