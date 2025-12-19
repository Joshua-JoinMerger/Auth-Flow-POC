import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6 p-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Better Auth Tortorial</h1>
          <p className="text-mutod-foreground">
            Learn how to implement forgot password functionality
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Dashboard (Protected)</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
