import React, { useState } from 'react'

export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(value)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="task-input">
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Add new task..."
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  )
}
