import { useState } from 'react';
import { DEFAULT_RULE, type RuleConfig } from '@jyansou/core';
import { TitleScreen } from './screens/TitleScreen.js';
import { SetupScreen } from './screens/SetupScreen.js';
import { GameScreen } from './screens/GameScreen.js';

/** 画面の種類。useState で切り替える（外部ルータは入れない, ADR-0003）。 */
type Screen = 'title' | 'setup' | 'game';

/**
 * 画面ルーター。title → setup → game を screen state で遷移させる。
 * ルール判定は持たず、各画面コンポーネントへ委譲する（CLAUDE.md）。
 */
export function App() {
  const [screen, setScreen] = useState<Screen>('title');
  const [rule, setRule] = useState<RuleConfig>(DEFAULT_RULE);

  // 対局開始: 設定を確定して対局画面へ。
  const startGame = (r: RuleConfig) => {
    setRule(r);
    setScreen('game');
  };

  // key={screen} で画面切替ごとに再マウントし、遷移演出（screenEnter）を発火させる。
  return (
    <div className="screen" key={screen}>
      {screen === 'title' && <TitleScreen onStart={() => setScreen('setup')} />}
      {screen === 'setup' && <SetupScreen rule={rule} onStart={startGame} onBack={() => setScreen('title')} />}
      {screen === 'game' && <GameScreen rule={rule} onExit={() => setScreen('setup')} />}
    </div>
  );
}
