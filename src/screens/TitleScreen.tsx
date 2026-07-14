/** タイトル画面。ロゴと「はじめる」だけを持つ最初の画面。 */
export function TitleScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="title">
      <div className="title-inner">
        <h1 className="title-logo">雀莊</h1>
        <p className="title-sub">JYANSOU — 対CPU リーチ麻雀</p>
        <button type="button" className="title-btn" onClick={onStart}>
          はじめる
        </button>
      </div>
    </div>
  );
}
