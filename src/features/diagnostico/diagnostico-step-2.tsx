import { FC, PropsWithChildren, Suspense } from "react";
import { Button, ContentBox } from "@/components";
import { useDiagnosisStore } from "@/hooks";
import type { DiagnosisRequest } from "@/client/reqTypes";
import DiagnosticoStep2Suspense from "./diagnostico-step-2-suspense";
import okIcon from "../../assets/imgs/icon_confirmCircled.png";
import reloadIcon from "../../assets/imgs/reset.png";
import DetalhesDoDiagnostico from "@/components/diagnostico/detalhes-do-diagnostico";

const DiagnosticoStep2: FC<
  PropsWithChildren<{ req: DiagnosisRequest | undefined; setReq: (arg: DiagnosisRequest | undefined) => void }>> = (props) => {
  const { req, setReq } = props;
  // `req` is always set when this step renders: step 1 sets it before advancing.
  const diagnosis = req!;
  const updateCurrentPage = useDiagnosisStore(
    (state) => state.setDiagnosticoStep
  );
  const goBackToStep1 = () => {
    updateCurrentPage(1);
    setReq(undefined)
  };

  return (
    <div className="h-full w-full flex justify-center">
      <div
        className="w-fit h-full grid grid-cols-2 grid-rows-auto justify-center items-center
       place-content-center place-items-center 2xl:gap-y-6 xl:gap-y-4 gap-y-2 2xl:gap-x-30 gap-x-10"
      >
        <div className="flex flex-col justify-center items-center place-self-end">
          <ContentBox.Root>
            <ContentBox.Title>Imagem Original</ContentBox.Title>
            <ContentBox.Content className="flex items-center justify-center">
              <Suspense fallback={<DiagnosticoStep2Suspense />}>
                <img src={diagnosis.file.data_url} alt="imagem-original" className="max-w-full max-h-full object-contain"/>
              </Suspense>
            </ContentBox.Content>
          </ContentBox.Root>
        </div>
        <Button
          onClick={() => {
            goBackToStep1();
          }}
          className="row-start-2 place-self-center flex items-center justify-center gap-2"
        >
          <img src={reloadIcon} alt="ok-mark" className="2xl:w-[30px] xl:w-[20px] w-[15px]" />
          Enviar novo exame
        </Button>

        <div className="flex flex-col justify-start items-start place-self-start">
          <ContentBox.Root>
            <ContentBox.Title className="flex justify-start gap-3">
              <img src={okIcon} alt="ok-mark" className="2xl:w-[30px]" />
              Análise Completa
            </ContentBox.Title>
            <ContentBox.Content className="flex items-center justify-center">
              <Suspense fallback={<DiagnosticoStep2Suspense />}>
                <DetalhesDoDiagnostico diagnosticos={diagnosis.results}/>
              </Suspense>
            </ContentBox.Content>
          </ContentBox.Root>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticoStep2;
