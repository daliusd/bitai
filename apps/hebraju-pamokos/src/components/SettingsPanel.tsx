import { useSettings } from '../lib/settings';
import { STYLES } from '../lib/styles';

/** Letter style and nikud switches shown above the exercises. */
export function SettingsPanel({ showNikud = true }: { showNikud?: boolean }) {
  const { styles, toggleStyle, nikud, setNikud, voice } = useSettings();
  return (
    <div className="settings">
      <fieldset className="decks">
        <legend>Raidžių stilius</legend>
        {STYLES.map((st) => (
          <label key={st.id} className="deck">
            <input
              type="checkbox"
              checked={styles.includes(st.id)}
              disabled={styles.length === 1 && styles.includes(st.id)}
              onChange={() => toggleStyle(st.id)}
            />
            <span className={`deck-label style-sample style-${st.id}`} lang="he" dir="rtl">
              אבג
            </span>
            <span className="deck-label">{st.label}</span>
            <span className="deck-desc">{st.description}</span>
          </label>
        ))}
      </fieldset>
      {showNikud && (
        <fieldset className="decks">
          <legend>Nikudas (balsių ženklai)</legend>
          <label className="deck">
            <input type="radio" name="nikud" checked={nikud} onChange={() => setNikud(true)} />
            <span className="deck-label style-sample style-knyginis" lang="he" dir="rtl">
              שָׁלוֹם
            </span>
            <span className="deck-label">Su nikudu</span>
          </label>
          <label className="deck">
            <input type="radio" name="nikud" checked={!nikud} onChange={() => setNikud(false)} />
            <span className="deck-label style-sample style-knyginis" lang="he" dir="rtl">
              שלום
            </span>
            <span className="deck-label">Be nikudo</span>
            <span className="deck-desc">kaip gatvėje</span>
          </label>
        </fieldset>
      )}
      {!voice && (
        <p className="aside">
          Jūsų naršyklėje nerasta hebrajų balso, todėl tarimo mygtukų nėra. Hebrajų balsą turi „iPhone“, „Mac“ ir
          dauguma „Android“ telefonų; „Windows“ kompiuteryje jį galima įdiegti nustatymuose (Laikas ir kalba → Kalba).
        </p>
      )}
    </div>
  );
}
