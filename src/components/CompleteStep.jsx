import styles from './ui.module.css'
import completeStyles from './CompleteStep.module.css'

export default function CompleteStep({ profile, preferences, integrations }) {
  return (
    <div className={completeStyles.layout}>
      <div className={styles.edTag}>Setup Complete</div>

      <h1 className={completeStyles.bigTitle}>
        You're<br /><em>live.</em>
      </h1>

      <div
        className={styles.headlineRule}
        style={{ width: '100%', marginBottom: 18 }}
      />

      <p className={completeStyles.body}>
        Your workspace is configured and ready. Everything is saved — update any
        of it from your account settings at any time.
      </p>

      <div className={completeStyles.chips}>
        {profile.name && (
          <span className={`${completeStyles.chip} ${completeStyles.accent}`}>
            {profile.avatar} {profile.name}
          </span>
        )}
        {profile.role && (
          <span className={completeStyles.chip}>{profile.role}</span>
        )}
        <span className={completeStyles.chip}>{preferences.theme} theme</span>
        {integrations.map((i) => (
          <span key={i} className={completeStyles.chip}>{i}</span>
        ))}
      </div>

      <button
        className={`${styles.btn} ${styles.btnPrimary}`}
        onClick={() => alert('🚀 Workspace launching!')}
      >
        Launch Workspace →
      </button>
    </div>
  )
}
