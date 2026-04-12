import { useParams } from 'react-router-dom'
import styles from './LearnPage.module.css'

/**
 * LearnPage - Ogrenme sayfasi ana container.
 * Playground, SyntaxPanel, ExplanationPanel burada birlesir.
 */
function LearnPage() {
  const { commandId } = useParams()
  const activeCommand = commandId || 'git-init'

  return (
    <div className={styles.page}>
      <div className={styles.commandHeader}>
        <h2 className={styles.commandName}>{activeCommand}</h2>
        <p className={styles.commandDescription}>
          Bu komutun detaylari burada gorunecek.
        </p>
      </div>

      <section className={styles.syntaxArea}>
        {/* SyntaxPanel ASAMA 9'da eklenecek */}
        <div className={styles.placeholder}>Syntax Paneli</div>
      </section>

      <section className={styles.playgroundArea}>
        {/* PlaygroundArea ASAMA 7'de eklenecek */}
        <div className={styles.placeholder}>Playground Alani</div>
      </section>

      <section className={styles.explanationArea}>
        {/* ExplanationPanel ASAMA 9'da eklenecek */}
        <div className={styles.placeholder}>Aciklama Paneli</div>
      </section>
    </div>
  )
}

export default LearnPage
