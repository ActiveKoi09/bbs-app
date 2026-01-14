export interface RehabContent {
    title: string;
    detail: string;
    dosage: string;
    pre: string;
    post: string;
    pmid: string;
    url: string;
}

export interface RehabLogic {
    range: [number, number];
    status: string;
    content: RehabContent[];
}
