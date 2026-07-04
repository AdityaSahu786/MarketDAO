import { useEffect, useState } from "react";
import { useSupabase } from "./useSupabase";

export function useUser() {
  const [claims, setClaims] = useState<any>(null);
  const supabase = useSupabase();

  useEffect(() => {
    async function loadClaims() {
      const { data } = await supabase.auth.getClaims();
      setClaims(data?.claims ?? null);
    }

    loadClaims();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async () => {
      const { data } = await supabase.auth.getClaims();
      setClaims(data?.claims ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  return {
    claims,
  };
}