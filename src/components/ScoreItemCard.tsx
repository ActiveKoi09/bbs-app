interface ScoreItemCardProps {
    name: string;
    score: number;
    onScoreChange: (score: number) => void;
}

export function ScoreItemCard({ name, score, onScoreChange }: ScoreItemCardProps) {
    return (
        <div className="item-card">
            <span className="item-name">{name}</span>
            <div className="button-group">
                {[0, 1, 2, 3, 4].map(s => (
                    <button
                        key={s}
                        className={`score-btn score-${s} ${score === s ? 'active' : ''}`}
                        onClick={() => onScoreChange(s)}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}
