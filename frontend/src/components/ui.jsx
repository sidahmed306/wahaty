import { useTranslation } from 'react-i18next'

/** Ligne fine avec un coin biseauté, reprise des flyers. */
export function AngledLine() {
  return (
    <svg className="angled-line" viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 13 H90 L102 1 H400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function SectionTitle({ kicker, title, children }) {
  return (
    <div className="section-title">
      {kicker && <div className="kicker">{kicker}</div>}
      <h2>{title}</h2>
      {children}
      <AngledLine />
    </div>
  )
}

/** Palmier chargé de dattes dont les palmes se balancent au vent. */
export function Palm({ small = false }) {
  return (
    <svg
      className={small ? 'palm palm-small' : 'palm'}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path className="palm-trunk" d="M47 96 L55 96 L54 47 L49 47 Z" />
      <path className="palm-rings" d="M47.5 86h7M48 76h6.5M48.5 66h6M49 56h5" />
      <g className="palm-crown">
        <path className="palm-leaf" d="M51 46 Q30 30 10 44 Q32 36 51 48Z" />
        <path className="palm-leaf" d="M51 46 Q72 30 92 44 Q70 36 51 48Z" />
        <path className="palm-leaf palm-leaf-dark" d="M51 46 Q36 18 20 15 Q40 26 51 48Z" />
        <path className="palm-leaf palm-leaf-dark" d="M51 46 Q66 18 82 15 Q62 26 51 48Z" />
        <path className="palm-leaf" d="M51 46 Q49 22 55 6 Q55 26 51 48Z" />
        <circle className="palm-date" cx="46" cy="52" r="3.2" />
        <circle className="palm-date palm-date-dark" cx="51" cy="54" r="3.2" />
        <circle className="palm-date" cx="56" cy="52" r="3.2" />
      </g>
    </svg>
  )
}

export function Loader() {
  const { t } = useTranslation()
  return (
    <div className="loader" role="status">
      <Palm />
      <span className="visually-hidden">{t('common.loading')}</span>
    </div>
  )
}

export function Empty({ children }) {
  const { t } = useTranslation()
  return (
    <div className="empty">
      <img src="/logo-mark.webp" alt="" />
      {children || t('common.empty')}
    </div>
  )
}

export function ErrorAlert({ error }) {
  const { t } = useTranslation()
  if (!error) return null
  const message =
    typeof error === 'string'
      ? error
      : error.status === 0 || error.name === 'TypeError'
        ? t('errors.network')
        : error.general || (error.fields && Object.values(error.fields)[0]) || t('errors.generic')
  return (
    <div className="alert" role="alert">
      {message}
    </div>
  )
}

const BADGE_COLORS = {
  approved: 'green',
  published: 'green',
  delivered: 'green',
  issued: 'green',
  loyal: 'green',
  premium: 'green',
  pending: 'orange',
  received: 'orange',
  confirmed: 'orange',
  prepared: 'orange',
  out_for_delivery: 'orange',
  new: 'orange',
  draft: 'grey',
  sold: 'grey',
  occasional: 'grey',
  inactive: 'grey',
  suspended: 'red',
  rejected: 'red',
  cancelled: 'red',
  late: 'red',
}

export function StatusBadge({ value, group }) {
  const { t } = useTranslation()
  if (!value) return null
  return <span className={`badge ${BADGE_COLORS[value] || ''}`}>{t(`${group}.${value}`)}</span>
}

export function Stat({ label, value, tone }) {
  return (
    <div className={`stat ${tone || ''}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  )
}
