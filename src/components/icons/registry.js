import {
  Activity, ArrowLeftRight, Bot, Brain, Cloud, Compass, CreditCard, Database, Landmark, Layers,
  Lock, Plug, Receipt, Search, ShieldCheck, Sparkles, Wallet, Network,
} from 'lucide-react'

// Maps data-file icon keys to Lucide components, keeping data files framework-free.
export const icons = {
  activity: Activity,
  arrows: ArrowLeftRight,
  bot: Bot,
  brain: Brain,
  card: CreditCard,
  cloud: Cloud,
  compass: Compass,
  database: Database,
  gateway: Network,
  landmark: Landmark,
  layers: Layers,
  lock: Lock,
  plug: Plug,
  receipt: Receipt,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  wallet: Wallet,
}

export const getIcon = (key) => icons[key] ?? Sparkles
