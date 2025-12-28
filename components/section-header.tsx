import Link from "next/link"

interface SectionHeaderProps {
  title: string
  href?: string
}

export function SectionHeader({ title, href }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-bold hover:underline">{href ? <Link href={href}>{title}</Link> : title}</h2>
      {href && (
        <Link href={href} className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
          {"Mostrar todo"}
        </Link>
      )}
    </div>
  )
}
