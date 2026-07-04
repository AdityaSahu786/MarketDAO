import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient('https://qlryqdawrguvmqpwjqwn.supabase.co', 'sb_publishable_j1jwO8QTA0YOyHzDj7WrPQ_QVIuomG1')

export function useUser() {
    const [claims, setClaims] = useState(null);

    useEffect(() => {
        supabase.auth.getClaims().then(({ data: { claims}}) => {
            setClaims(claims);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(() => {
            supabase.auth.getClaims().then(({ data: { claims }}) => {
                setClaims(claims)
            })
        })

        return () => subscription.unsubscribe();
        }, [])

        return {
            claims
        }
    }
