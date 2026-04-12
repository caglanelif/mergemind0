import styles from './MonitorFrame.module.css'

/**
 * MonitorFrame - Tekrar kullanilabilir monitor cercevesi.
 * @param {string} title - Monitor basligi
 * @param {string} variant - local | remote | staging | stash
 * @param {React.ReactNode} children - Monitor icerigi
 * @param {string} className - Ek CSS sinifi
 */
function MonitorFrame({
  title,
  variant = 'local',
  children,
  className = '',
}) {
  const variantLabels = {
    local: 'Yerel Depo',
    remote: 'GitHub',
    staging: 'Staging Area',
    stash: 'Stash',
  }

  const displayTitle = title || variantLabels[variant] || 'Monitor'

  return (
    <div className={`${styles.frame} ${styles[variant]} ${className}`}>
      <div className={styles.header}>
        <div className={styles.dots}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
        <span className={styles.title}>{displayTitle}</span>
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}

export default MonitorFrame
