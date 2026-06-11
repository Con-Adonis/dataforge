import { useEffect, useState } from 'react'
import { useStore } from '../lib/store'

export function XpToast() {
  const lastXpGain = useStore((s) => s.lastXpGain)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!lastXpGain || Date.now() - lastXpGain.at > 3000) return
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 1900)
    return () => clearTimeout(t)
  }, [lastXpGain])

  if (!visible || !lastXpGain) return null
  return <div className="xp-toast" key={lastXpGain.at}>⚡ +{lastXpGain.amount} XP</div>
}
