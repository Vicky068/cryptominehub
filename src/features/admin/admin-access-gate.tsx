"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AdminAccessGate({ message }: { message: string }) {
  return (
    <Card className="p-8 text-center">
      <p className="text-red-600">{message}</p>
      <Button href="/login?callbackUrl=/admin" className="mt-4" variant="secondary">
        Sign in as admin
      </Button>
    </Card>
  );
}
