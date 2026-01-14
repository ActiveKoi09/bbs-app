import type { RehabContent } from '../types';

interface RehabCardProps {
    content: RehabContent;
}

export function RehabCard({ content }: RehabCardProps) {
    return (
        <div className="rehab-card">
            <span className="rehab-title">{content.title}</span>
            <div className="dosage">{content.dosage}</div>
            <div style={{ marginBottom: '5px' }}>{content.detail}</div>
            <div className="stats">BBS: {content.pre} → {content.post}</div>
            <a href={content.url} target="_blank" rel="noopener noreferrer" className="pmid">
                PMID: {content.pmid} ↗
            </a>
        </div>
    );
}
