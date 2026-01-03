import { useState } from 'react'

export default function HeaderTopNotice() {
  const [open, setOpen] = useState(true)

  if (!open) return null

  return (
    <div className="topNotice">
      <div className="container topNoticeInner">
        <div>
          Get Up to <strong>40% OFF</strong> New-Season Styles
        </div>
        <button
          type="button"
          className="topNoticeClose"
          aria-label="Close notice"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
      </div>
    </div>
  )
}
