function Brand({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
        S
      </span>
      <span className={`text-xl font-bold ${light ? 'text-white' : 'text-slate-900'}`}>
        ROYAL CREST
      </span>
    </div>
  )
}

export default Brand