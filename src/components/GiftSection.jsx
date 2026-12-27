function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div className="gift-section">
      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onChange({ isGift: e.target.checked })}
        />
        Это подарок
      </label>
      {isGift && (
        <textarea
          placeholder="Текст для открытки"
          value={giftNote}
          onChange={(e) => onChange({ giftNote: e.target.value })}
        />
      )}
    </div>
  )
}

export default GiftSection