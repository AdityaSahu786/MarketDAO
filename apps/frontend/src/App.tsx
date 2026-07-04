import { useSupabase } from "./hooks/useSupabase";
import { useUser } from "./hooks/useUser";

function App() {
  const { claims } = useUser();
  const supabase = useSupabase();

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      {!claims && window.solflare && (
        <button
          onClick={async () => {
            const { error } = await supabase.auth.signInWithWeb3({
              chain: "solana",
              statement: "I confirm I want to signin to prediction market v2",
              wallet: window.solflare,
            });

            if (error) {
              console.error(error);
            }
          }}
        >
          Sign in with Solflare
        </button>
      )}

      {claims && (
        <>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
            }}
          >
            Logout
          </button>

          <h2>Wallet</h2>

          <p>
            <strong>Address:</strong>{" "}
            {claims.user_metadata.custom_claims.address}
          </p>

          <p>
            <strong>Chain:</strong>{" "}
            {claims.user_metadata.custom_claims.chain}
          </p>
        </>
      )}
    </div>
  );
}

export default App;