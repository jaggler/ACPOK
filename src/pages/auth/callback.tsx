// AuthCallback.tsx - FIXED VERSION (handles deregistration reliably)
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, memberService } from "../../supabase";

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuth = async () => {
      try {
        console.log("=== AUTH CALLBACK STARTED ===");

        // ✅ STEP 1: Get the Supabase session
        const { data: { session }, error } = await supabase.auth.getSession();

        console.log("Session data:", session);
        console.log("Session error:", error);

        if (error || !session) {
          console.error("No session found:", error);
          navigate("/registration?error=no_session");
          return;
        }

        // ✅ STEP 2: Extract possible URL-based action and parameters
        const params = new URLSearchParams(window.location.search);
        const urlAction = params.get("action");
        const urlId = params.get("id_number");
        const urlReason = params.get("reason");

        // ✅ STEP 3: Determine action priority
        const action = urlAction || session.user.user_metadata?.action;
        const additionalData = session.user.user_metadata?.data;

        console.log("=== METADATA ANALYSIS ===");
        console.log("Action (final):", action);
        console.log("URL params:", { urlAction, urlId, urlReason });
        console.log("AdditionalData:", additionalData);
        console.log("Full user metadata:", session.user.user_metadata);

        // ✅ STEP 4: Handle deregistration
        if (action === "deregistration") {
          console.log("=== PROCESSING DEREGISTRATION ===");

          // Extract data either from URL or metadata fallback
          const id_number =
            urlId ||
            additionalData?.id_number ||
            session.user.user_metadata?.id_number;
          const reason =
            urlReason ||
            additionalData?.reason ||
            session.user.user_metadata?.reason ||
            "No reason provided";
          const email =
            session.user.email ||
            additionalData?.email ||
            params.get("email");

          console.log("Deregistration parsed data:", {
            id_number,
            email,
            reason,
          });

          if (!id_number) {
            console.error("Missing ID number for deregistration");
            navigate(
              "/registration?error=deregistration_failed&message=Missing ID number"
            );
            return;
          }

          if (!email) {
            console.error("Missing email for deregistration");
            navigate(
              "/registration?error=deregistration_failed&message=Missing email"
            );
            return;
          }

          console.log("Calling deregisterMember with:", {
            id_number,
            email,
            reason,
          });

          const { success, error: deregError } =
            await memberService.deregisterMember(
              id_number,
              email,
              reason || "No reason provided"
            );

          if (success) {
            console.log("✅ Deregistration successful");
            navigate("/registration?success=deregistered");
          } else {
            console.log("❌ Deregistration failed:", deregError);
            navigate(
              `/registration?error=deregistration_failed&message=${encodeURIComponent(
                deregError || ""
              )}`
            );
          }
        }
        // ✅ STEP 5: Handle registration
        else if (action === "registration") {
          console.log("=== PROCESSING REGISTRATION ===");

          const formData = session.user.user_metadata?.formData;

          if (!formData) {
            console.error("No form data found for registration");
            navigate(
              "/registration?error=registration_failed&message=No registration data found"
            );
            return;
          }

          const { success, error: regError } =
            await memberService.registerMember(formData);

          if (success) {
            console.log("✅ Registration successful");
            navigate("/registration?success=registered");
          } else {
            console.log("❌ Registration failed:", regError);
            navigate(
              `/registration?error=registration_failed&message=${encodeURIComponent(
                regError || ""
              )}`
            );
          }
        }
        // ✅ STEP 6: Handle unknown actions
        else {
          console.error("Unknown action:", action);
          navigate("/registration?error=unknown_action");
        }

        // ✅ STEP 7: Always sign out after processing
        await supabase.auth.signOut();
        console.log("=== AUTH CALLBACK COMPLETED ===");
      } catch (err) {
        console.error("Error in auth callback:", err);
        navigate("/registration?error=processing_failed");
      }
    };

    handleAuth();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-acpok-yellow mx-auto mb-4"></div>
        <p className="text-gray-600">Processing your request...</p>
      </div>
    </div>
  );
};

export default AuthCallback;
