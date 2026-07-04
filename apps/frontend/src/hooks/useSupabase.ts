import { createClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

export function useSupabase() {
    const [supabase, setSupabase] = useState(createClient('https://qlryqdawrguvmqpwjqwn.supabase.co', 'sb_publishable_j1jwO8QTA0YOyHzDj7WrPQ_QVIuomG1'));
    return supabase;
}