"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

/** Shown when a page fails while rendering. The header and footer stay in place. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <PageHeader
        title="Something went wrong"
        lead="This page didn’t load properly. Try again, or go back to the home page."
      />
      <Container className="flex flex-wrap gap-3 pb-24">
        <Button onClick={() => retry()}>Try Again</Button>
        <ButtonLink href="/" variant="secondary">
          Go to Home
        </ButtonLink>
      </Container>
    </>
  );
}
