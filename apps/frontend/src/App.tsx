import axios from "axios";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { useState} from "react";
import { useUser } from "./hooks/useUser";

function App() {
  const [supabase, setSupabase] = useState(createClient("https://qlryqdawrguvmqpwjqwn.supabase.co", "sb_publishable_j1jwO8QTA0YOyHzDj7WrPQ_QVIuomG1"));
  return <AppWrapper supabase={supabase} />;
}
function AppWrapper({supabase}: {supabase: SupabaseClient}) {
  const { claims} = useUser(supabase);

  return <div>
    {window.solflare && !claims && <button onClick={async () => {
       await supabase.auth.signInWithWeb3({
        chain: "solana",
        statement: "I confirm I want to signin to prediction market v2",
        wallet: window.solflare,
      });
    }}>Signin with Solflare</button>}

    <button onClick={async () => {
      await supabase.auth.signOut();
    }}>Logout</button>
          <button onClick={async () => {
         await supabase.auth.getSession().then(r =>  {
          console.log(r.data.session?.access_token);
         axios.post("http://localhost:3000/buy", {

         }, {
             headers: {
                Authorization: r.data.session?.access_token
             }
         } )
        })
      }}>Click here to buy</button>
  </div>
};

export default App;