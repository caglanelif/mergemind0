import { motion } from 'framer-motion'
import styles from './SyntaxPanel.module.css'

/**
 * SyntaxPanel - Terminal görünümünde git komut syntax'ını gösterir.
 * Üst kısım: Terminal benzeri example çıktı
 * Alt kısım: Kullanım şekilleri tablosu
 */
function SyntaxPanel({ commandData }) {
  if (!commandData || !commandData.syntax) {
    return null
  }

  const { syntax } = commandData

  return (
    <motion.div
      className={styles.panel}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      key={commandData.id}
    >
      {/* Terminal Başlığı */}
      <div className={styles.terminalHeader}>
        <div className={styles.terminalDots}>
          <span className={styles.dotRed}></span>
          <span className={styles.dotYellow}></span>
          <span className={styles.dotGreen}></span>
        </div>
        <span className={styles.terminalTitle}>
          Terminal — {syntax.title}
        </span>
        <div className={styles.terminalActions}>
          <span className={styles.terminalBadge}>bash</span>
        </div>
      </div>

      {/* Terminal İçeriği */}
      <div className={styles.terminalBody}>
        {syntax.terminalExample.map((line, index) => (
          <motion.div
            key={index}
            className={styles.terminalLine}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, duration: 0.25 }}
          >
            <span style={{ color: line.color || '#D4D4D4' }}>
              {line.text || '\u00A0'}
            </span>
          </motion.div>
        ))}
        <div className={styles.cursor}>█</div>
      </div>

      {/* Kullanım Şekilleri */}
      <div className={styles.usageSection}>
        <h4 className={styles.usageTitle}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 17 10 11 4 5"></polyline>
            <line x1="12" y1="19" x2="20" y2="19"></line>
          </svg>
          Kullanım Şekilleri
        </h4>
        <div className={styles.usageList}>
          {syntax.usage.map((item, index) => (
            <motion.div
              key={index}
              className={styles.usageItem}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05, duration: 0.3 }}
            >
              <code className={styles.usageCommand}>{item.command}</code>
              <span className={styles.usageDesc}>{item.description}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default SyntaxPanel
