import type { RehabLogic } from './types';

export const items = [
    "1. 立ち上がり", "2. 立位保持", "3. 座位保持", "4. 着座", "5. 移乗",
    "6. 閉眼立位", "7. 両足揃え立位", "8. 前方リーチ", "9. 床の物拾い",
    "10. 振り返り", "11. 360度回転", "12. 段差踏み換え", "13. 継ぎ足立位", "14. 片脚立位"
];

export const rehabLogic: RehabLogic[] = [
    {
        range: [0, 14], status: "起立困難・要介助レベル", content: [
            { title: "課題指向型：Sit-to-Stand (STS) 基礎", detail: "麻痺側への強制荷重セッティング（非麻痺側を前方へ）。離殿直前の前方重心移動を繰り返す。", dosage: "4週間 / 週5回 / 1日100回〜(10回×10set)", pre: "18.2 ± 7.4", post: "25.4 ± 10.7", pmid: "26316235", url: "https://pubmed.ncbi.nlm.nih.gov/26316235/" },
            { title: "下肢電気刺激(NMES) + 支持立位", detail: "大腿四頭筋・ハムストリングスへ20-50Hzの刺激。装具(KAFO)を用いた静止立位保持。", dosage: "4週間 / 毎日 / 1回20分", pre: "FAC 0.5", post: "FAC 1.2", pmid: "35607563", url: "https://pubmed.ncbi.nlm.nih.gov/35607563/" }
        ]
    },
    {
        range: [15, 35], status: "起立見守り・装具歩行レベル", content: [
            { title: "高強度 Sit-to-Stand 訓練", detail: "椅子の高さを段階的に低くし、股関節伸展筋群の出力を最大化。麻痺側への荷重率を40%以上へ。", dosage: "4-8週間 / 週5回 / 1回30分(反復)", pre: "39.3 ± 3.1", post: "47.7 ± 4.7", pmid: "26316235", url: "https://pubmed.ncbi.nlm.nih.gov/26316235/" },
            { title: "装具療法（AFO）下での段差踏み換え", detail: "SHB AFOまたはゲイトソリューションを用い、麻痺側単脚支持時間を延長させるステップ練習。", dosage: "8週間 / 週3-5回 / 1回40分", pre: "43.1 ± 7.9", post: "47.7 ± 4.7", pmid: "32412431", url: "https://pubmed.ncbi.nlm.nih.gov/32412431/" }
        ]
    },
    {
        range: [36, 45], status: "歩行自立・転倒高リスクレベル", content: [
            { title: "課題指向型サーキット訓練", detail: "障害物回避、方向転換(360度)、不整地歩行を組み合わせた10〜12項目のサーキット。", dosage: "12週間 / 週3回 / 1回60分(休憩含)", pre: "44.7 ± 7.9", post: "46.5 ± 4.2", pmid: "22577163", url: "https://pubmed.ncbi.nlm.nih.gov/22577163/" },
            { title: "動的ステップ・バランス練習", detail: "前後左右への随意的ステップ。視覚フィードバック(鏡)を用いた正中位保持訓練。", dosage: "4-8週間 / 週3回 / 1回45分", pre: "42.5 ± 3.1", post: "48.4 ± 2.7", pmid: "27033528", url: "https://pubmed.ncbi.nlm.nih.gov/27033528/" }
        ]
    },
    {
        range: [46, 56], status: "屋外歩行・転倒低リスクレベル", content: [
            { title: "高強度インターバル歩行 (HIIT)", detail: "最大歩行速度の70-80%での3分間歩行 ＋ 緩徐歩行を反復。心肺負荷も考慮。", dosage: "4-8週間 / 週3回 / 1回30分", pre: "49.1 ± 6.2", post: "51.1 ± 6.5", pmid: "32035826", url: "https://pubmed.ncbi.nlm.nih.gov/32035826/" },
            { title: "地域移行ホームエクササイズ", detail: "片脚立位、継ぎ足立位、タンデム歩行を主軸とした生活環境下での自主トレーニング。", dosage: "12ヶ月（継続） / 週5回 / 1回20分", pre: "52.7 ± 4.5", post: "53.7 ± 4.5", pmid: "23385655", url: "https://pubmed.ncbi.nlm.nih.gov/23385655/" }
        ]
    }
];
