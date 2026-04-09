import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon?: LucideIcon
  title: string
  description: string
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="p-8 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors">
      {Icon && (
        <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      )}
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-foreground/70">{description}</p>
    </div>
  )
}
