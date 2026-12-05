import type { ImageType } from 'react-images-uploading'

export interface DiagnosisResult {
    condition_name: string
    probability: number
}

interface ServerRes {
    original_filename: string
    exam_type: string
    results: DiagnosisResult[]
    patient_sex_considered?: string | null
}

interface ClientReq {
    file: ImageType
    exam_type: string
    patient_sex?: string
    selected_diseases_json?: string[]
}

// The diagnosis request shared between steps: the server response plus the
// uploaded image (which always carries its data_url).
export interface DiagnosisRequest extends ServerRes {
    file: ImageType
}

export interface ReqTypes {
    sendImage: (path: string, reqData: ClientReq) => Promise<ServerRes>
}

export type { ServerRes }
