// Поле телефона с автоматическим форматированием в российский формат
// +7 (999) 999-99-99

export default function PhoneInput({ value, onChange }) {
  const format = (raw) => {
    // Оставляем только цифры
    let digits = raw.replace(/\D/g, '')

    // Нормализуем: 8 → 7, +7 → 7
    if (digits.startsWith('8')) digits = '7' + digits.slice(1)
    if (digits.startsWith('7')) digits = digits // ok
    else if (digits.length > 0) digits = '7' + digits // добавляем 7 если начало не то

    // Обрезаем до 11 цифр (7 + 10 номер)
    digits = digits.slice(0, 11)

    const d = digits.slice(1) // убираем ведущую 7

    let result = ''
    if (digits.length === 0) return ''
    result = '+7'
    if (d.length > 0) result += ' (' + d.slice(0, 3)
    if (d.length >= 3) result += ') '
    if (d.length > 3)  result += d.slice(3, 6)
    if (d.length >= 6) result += '-'
    if (d.length > 6)  result += d.slice(6, 8)
    if (d.length >= 8) result += '-'
    if (d.length > 8)  result += d.slice(8, 10)

    return result
  }

  const handleChange = (e) => {
    const raw = e.target.value
    // Если пользователь стирает — разрешаем
    if (raw.length < value.length) {
      // Стираем последнюю цифру
      const digits = value.replace(/\D/g, '').slice(0, -1)
      onChange(format(digits))
      return
    }
    onChange(format(raw))
  }

  const isValid = value.replace(/\D/g, '').length === 11

  return (
    <div className="form-group">
      <label>Контактный телефон</label>
      <input
        type="tel"
        value={value}
        placeholder="+7 (999) 999-99-99"
        onChange={handleChange}
        onKeyDown={(e) => {
          // Разрешаем стирание и навигацию
          if (['Backspace','Delete','ArrowLeft','ArrowRight','Tab'].includes(e.key)) return
          // Блокируем нецифровые символы
          if (!/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault()
        }}
        style={{
          borderColor: value && !isValid
            ? 'rgba(248,113,113,0.6)'
            : value && isValid
            ? 'rgba(74,222,128,0.5)'
            : undefined
        }}
        maxLength={18}
      />
      {value && !isValid && (
        <span style={{
          fontSize: '.7rem',
          color: '#f87171',
          marginTop: 4,
          display: 'block'
        }}>
          Введите полный номер телефона
        </span>
      )}
    </div>
  )
}
