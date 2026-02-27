"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isJwtExpired } from '../utils/jwt';

export function useAuthRedirect() {
  const router = useRouter();
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token || isJwtExpired(token)) {
      localStorage.removeItem("token");
      router.replace("/login");
    }
  }, [router]);
}
