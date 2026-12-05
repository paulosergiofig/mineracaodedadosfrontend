import { DiagnosticoStep1 } from "./diagnostico-step-1";
import { useDiagnosisStore } from "@/hooks";
import DiagnosticoStep2 from "./diagnostico-step-2";
import { useState } from "react";
import type { DiagnosisRequest } from "@/client/reqTypes";

export const DiagnosticoSteps = () => {
  const currentStep = useDiagnosisStore((state) => state.diagnosticoStep);
  const [req, setReq] = useState<DiagnosisRequest>()

  if (currentStep === 1) {
    return <DiagnosticoStep1 req={req} setReq={setReq} />;
  } else {
    return <DiagnosticoStep2 req={req} setReq={setReq} />;
  }
};
