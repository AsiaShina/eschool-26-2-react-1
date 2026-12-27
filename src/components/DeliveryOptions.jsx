function DeliveryOptions({ delivery, onChange }) {
  return (
    <div className="delivery-options">
      <h3>Способ получения</h3>
      <label>
        <input
          type="radio"
          checked={delivery.method === 'pickup'}
          onChange={() => onChange({ method: 'pickup' })}
        />
        Самовывоз
      </label>
      <label>
        <input
          type="radio"
          checked={delivery.method === 'courier'}
          onChange={() => onChange({ method: 'courier' })}
        />
        Курьер
      </label>
      {delivery.method === 'courier' && (
        <div className="courier-fields">
          <input
            type="text"
            placeholder="Адрес"
            value={delivery.address}
            onChange={(e) => onChange({ address: e.target.value })}
          />
          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />
            Подарочная упаковка (+100 руб.)
          </label>
        </div>
      )}
      {delivery.method === 'pickup' && (
        <select value={delivery.point} onChange={(e) => onChange({ point: e.target.value })}>
          <option value="">Выберите пункт выдачи</option>
          <option value="point1">ул. Ленина, 10</option>
          <option value="point2">пр. Мира, 25</option>
          <option value="point3">ул. Пушкина, 5</option>
        </select>
      )}
    </div>
  )
}

export default DeliveryOptions