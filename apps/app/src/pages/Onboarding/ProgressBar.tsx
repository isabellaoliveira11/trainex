export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full mb-8 bg-gray-200 h-2 rounded-full">
      <div
        className="h-2 rounded-full transition-all"
        style={{
          width: `${value}%`,
          background: "linear-gradient(135deg, #6BBF43, #A1E673)",
        }}
      />
    </div>
  )
}
