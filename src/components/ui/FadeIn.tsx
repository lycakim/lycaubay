import { useInView } from '../../hooks/useInView'

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'in' | 'scale'
  as?: 'div' | 'span' | 'li'
}

const animMap = { up: 'animate-fade-up', in: 'animate-fade-in', scale: 'animate-scale-in' }

export default function FadeIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as: Tag = 'div',
}: FadeInProps) {
  const { ref, inView } = useInView()
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLSpanElement & HTMLLIElement>}
      className={[className, inView ? animMap[direction] : 'opacity-0'].filter(Boolean).join(' ')}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
