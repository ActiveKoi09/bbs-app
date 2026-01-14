import { RehabCard } from './RehabCard';
import type { RehabLogic } from '../types';

interface FooterProps {
    totalScore: number;
    currentLogic: RehabLogic | undefined;
}

export function Footer({ totalScore, currentLogic }: FooterProps) {
    return (
        <div className="sticky-footer">
            <div className="score-row">
                <span>合計スコア: <span style={{ fontSize: '0.8rem' }}>【{currentLogic?.status}】</span></span>
                <span className="score-val">{totalScore}</span>
            </div>
            <div className="rehab-grid">
                {currentLogic?.content.slice(0, 3).map((c, index) => (
                    <RehabCard content={c} key={index} />
                ))}
            </div>
        </div>
    );
}
