import { useState, useRef } from 'react'
import { useDadata } from '../hooks/useDadata'

// Поле с выпадающими подсказками Dadata (только для улицы)
export default function AddressInput({ label, value, onChange, placeholder }) {
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)
  const { getSuggestions } = useDadata()
  const timer = useRef(null)

  const handleChange = async (v) => {
    onChange(v)
    clearTimeout(timer.current)
    timer.current = setTimeout(async () => {
      const s = await getSuggestions(v)
      setSuggestions(s)
      setOpen(s.length > 0)
    }, 350)
  }

  const pick = (val) => {
    onChange(val)
    setOpen(false)
    setSuggestions([])
  }

  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => handleChange(e.target.value)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
      />
      {open && suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((s, i) => (
            <li key={i} onMouseDown={() => pick(s)}>
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
