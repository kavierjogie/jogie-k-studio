import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-5 pt-24 sm:px-8">
      <p className="label mb-4">404</p>
      <h1 className="font-display text-4xl font-bold">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-fg-2">The link may be old or mistyped.</p>
      <Button href="/" className="mt-8">Back to the home page</Button>
    </section>
  );
}
