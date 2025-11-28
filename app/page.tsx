'use client'
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
const HomePage =  () => {
  const router = useRouter();
   const [session, setSession] = useState<any>(null);

  useEffect(() => {
    async function fetchSession() {
      const currentSession = await authClient.getSession();
      setSession(currentSession?.data ?? null);
    }
    fetchSession();
  }, []);

  
  async function handleLogout() {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          toast.success("Logged out successfully");
        },
        onError: (error) => {
          console.error("Logout failed:", error);
        },
      },
    });
  } 
  return (
    <div>
      <ThemeToggle />
      {session ? (
        <div>
          <p>{session.user.name}</p>
          <Button onClick={() => handleLogout()}>Logout</Button>
        </div>
      ): (
        <Button>Login</Button>
      )}
    </div>
  )
}

export default HomePage
