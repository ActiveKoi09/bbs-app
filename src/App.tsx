import { useState, useMemo } from 'react';
import { items, rehabLogic } from './data';
import { ScoreItemCard } from './components/ScoreItemCard';
import { Footer } from './components/Footer';

function App() {
    const [scores, setScores] = useState<number[]>(new Array(items.length).fill(0));

    const handleSetScore = (itemIndex: number, score: number) => {
        const newScores = [...scores];
        newScores[itemIndex] = score;
        setScores(newScores);
    };

    const totalScore = useMemo(() => scores.reduce((a, b) => a + b, 0), [scores]);

    const currentLogic = useMemo(() => {
        return rehabLogic.find(l => totalScore >= l.range[0] && totalScore <= l.range[1]);
    }, [totalScore]);

    return (
        <>
            <h1>BBS アルゴリズム処方（用量・頻度完全版）</h1>

            <div id="items-container">
                {items.map((name, idx) => (
                    <ScoreItemCard
                        key={idx}
                        name={name}
                        score={scores[idx]}
                        onScoreChange={(score) => handleSetScore(idx, score)}
                    />
                ))}
            </div>

            <Footer totalScore={totalScore} currentLogic={currentLogic} />
        </>
    );
}

export default App;
