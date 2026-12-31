import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ErrorApi } from "@/lib/http";

export function CargaPanelError({ error }: { error: unknown }) {
  if (error instanceof ErrorApi && error.status === 401) redirect("/login");

  return (
    <main className="mx-auto max-w-lg space-y-4 p-6">
      <Alert variant="destructive">
        <AlertCircle />
        <AlertDescription>
          {error instanceof ErrorApi
            ? error.message
            : "No pudimos cargar los datos."}
        </AlertDescription>
      </Alert>
      <Button asChild>
        <Link href="/agenda">Volver a la agenda</Link>
      </Button>
    </main>
  );
}
