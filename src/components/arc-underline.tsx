// a very shallow arc, slightly shorter than the text; the parent needs `relative`
export function ArcUnderline() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-1.5 top-full h-[3px] rounded-t-[50%_100%] border-t border-purple-500"
    />
  )
}
