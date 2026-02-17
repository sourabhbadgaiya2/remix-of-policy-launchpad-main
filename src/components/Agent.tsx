import React, { useEffect, useRef } from "react";

// global.d.ts
export {};

declare global {
  interface Window {
    AGENQ?: {
      render: (config: {
        agentId: string;
        projectId?: string;
        customerCode?: string;
      }) => void;
      destroy?: () => void;
    };
  }
}

const AGENT_URL =
  "https://cdnstaticfiles.blob.core.windows.net/cdn/clientsdk/agenq-client-sdk.js";

const AGENT_ID = "52a6cd3b-575d-4885-a01c-311181a22055";

export default function Agent() {
  const isMounted = useRef(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isMounted.current) return;

    // ✅ SSR Safety
    if (typeof window === "undefined") return;

    const loadScript = () => {
      return new Promise<void>((resolve, reject) => {
        // 🔹 Prevent duplicate script injection
        if (document.querySelector(`script[src="${AGENT_URL}"]`)) {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src = AGENT_URL;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject("Failed to load AGENQ SDK");

        document.body.appendChild(script);
      });
    };

    const waitForSDK = () => {
      intervalRef.current = setInterval(() => {
        if (window.AGENQ?.render) {
          clearInterval(intervalRef.current!);
          isMounted.current = true;

          window.AGENQ.render({
            // agentId: AGENT_ID,
            // agentId: "10a6b680-96d2-465b-84bb-5e3dea6aa997",
            // projectId: "96f356d5-cdce-4de8-bd47-a2d0111ab164",
            // customerCode: "GROUP-BENEFITS",
            agentId: "2a954f71-3a1e-4441-b448-d28ad16a108f",
            projectId: "fba5caf5-05ef-4cf6-9a54-cda96b9b344f",
            customerCode: "PHARMACHUTE",
          });
        }
      }, 100);
    };

    loadScript().then(waitForSDK).catch(console.error);

    return () => {
      // 🧹 Cleanup
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      if (window.AGENQ?.destroy) {
        window.AGENQ.destroy();
      }

      isMounted.current = false;
    };
  }, []);

  return <div id='agenq-root' />;
}
