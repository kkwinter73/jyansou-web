import { useState } from 'react';
import { type RuleConfig } from '@jyansou/core';

/** 対局設定画面。ルール（対局長さ・赤ドラ・アガリやめ）を決めて対局へ進む。 */
export function SetupScreen({ rule, onStart, onBack }: {
  rule: RuleConfig;
  onStart: (r: RuleConfig) => void;
  onBack: () => void;
}) {
  const [gameLength, setGameLength] = useState<RuleConfig['gameLength']>(rule.gameLength);
  const [akaCount, setAkaCount] = useState(rule.akaCount);
  const [agariyame, setAgariyame] = useState(rule.agariyame);

  return (
    <div className="start">
      <div className="start-card">
        <button type="button" className="start-back" onClick={onBack} aria-label="タイトルへ戻る">‹ 戻る</button>
        <h1>雀莊</h1>
        <p className="start-sub">対局設定</p>

        <div className="setting" role="group" aria-label="対局">
          <span className="setting-label">対局</span>
          <div className="seg">
            <button type="button" className={gameLength === 'tonpuu' ? 'on' : ''} aria-pressed={gameLength === 'tonpuu'} onClick={() => setGameLength('tonpuu')}>東風戦</button>
            <button type="button" className={gameLength === 'hanchan' ? 'on' : ''} aria-pressed={gameLength === 'hanchan'} onClick={() => setGameLength('hanchan')}>半荘戦</button>
          </div>
        </div>

        <div className="setting" role="group" aria-label="赤ドラ">
          <span className="setting-label">赤ドラ</span>
          <div className="seg">
            {[0, 1, 2, 3].map((n) => (
              <button key={n} type="button" className={akaCount === n ? 'on' : ''} aria-pressed={akaCount === n} onClick={() => setAkaCount(n)}>{n}枚</button>
            ))}
          </div>
        </div>

        <div className="setting" role="group" aria-label="アガリやめ">
          <span className="setting-label">アガリやめ</span>
          <div className="seg">
            <button type="button" className={agariyame ? 'on' : ''} aria-pressed={agariyame} onClick={() => setAgariyame(true)}>あり</button>
            <button type="button" className={!agariyame ? 'on' : ''} aria-pressed={!agariyame} onClick={() => setAgariyame(false)}>なし</button>
          </div>
        </div>

        <button type="button" className="primary start-btn" onClick={() => onStart({ ...rule, gameLength, akaCount, agariyame })}>
          対局開始
        </button>
      </div>
    </div>
  );
}
