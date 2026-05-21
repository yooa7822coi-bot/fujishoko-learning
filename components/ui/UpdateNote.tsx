interface UpdateNoteProps {
  date: string
  className?: string
}

export function UpdateNote({ date, className = '' }: UpdateNoteProps) {
  return (
    <p className={`text-xs text-gray-400 flex items-center gap-1 ${className}`}>
      <span aria-hidden="true">🔄</span>
      <span>{date}確認時点の情報</span>
    </p>
  )
}
