function CategorySelect({ value, onChange }) {
  const categories = [
    { value: '', label: 'Любая' },
    { value: 'wisdom', label: 'Мудрость' },
    { value: 'life', label: 'Жизнь' },
    { value: 'love', label: 'Любовь' },
    { value: 'humor', label: 'Юмор' },
    { value: 'success', label: 'Успех' },
    { value: 'courage', label: 'Смелость' },
    { value: 'happiness', label: 'Счастье' },
  ]

  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {categories.map(cat => (
        <option key={cat.value} value={cat.value}>
          {cat.label}
        </option>
      ))}
    </select>
  )
}

export default CategorySelect