export const parameterInfo = [
  { key: 'ph', symbol: 'pH', label: 'Водневий показник', unit: 'од.', min: 6.5, max: 8.5, description: 'Характеризує кислотність або лужність води.' },
  { key: 'hardness', symbol: 'Ca/Mg', label: 'Загальна жорсткість', unit: 'ммоль/л', limit: 7, description: 'Пов’язана з вмістом сполук кальцію та магнію.' },
  { key: 'iron', symbol: 'Fe', label: 'Залізо загальне', unit: 'мг/л', limit: 0.2, description: 'Підвищений вміст може впливати на колір і присмак.' },
  { key: 'nitrate', symbol: 'NO₃⁻', label: 'Нітрати', unit: 'мг/л', limit: 50, description: 'Сполуки азоту, важливі для контролю якості води.' },
  { key: 'sulfate', symbol: 'SO₄²⁻', label: 'Сульфати', unit: 'мг/л', limit: 250, description: 'Природні мінеральні компоненти води.' },
  { key: 'conductivity', symbol: 'EC', label: 'Електропровідність', unit: 'мкСм/см', limit: null, description: 'Довідковий показник сумарної кількості розчинених іонів.' }
];
export const waterSamples = [
  { id: 'spring', name: 'Умовне гірське джерело', place: 'Навчальний сценарій', tag: 'Джерело', values: { ph: 7.2, hardness: 3.8, iron: 0.08, nitrate: 8, sulfate: 34, conductivity: 280 } },
  { id: 'tap', name: 'Умовний міський водогін', place: 'Навчальний сценарій', tag: 'Водогін', values: { ph: 7.5, hardness: 4.6, iron: 0.12, nitrate: 18, sulfate: 72, conductivity: 410 } },
  { id: 'well', name: 'Умовна приватна криниця', place: 'Навчальний сценарій', tag: 'Криниця', values: { ph: 6.8, hardness: 6.2, iron: 0.31, nitrate: 42, sulfate: 115, conductivity: 690 } }
];
export function assessWater(values) {
  return parameterInfo.map(p => {
    const n = Number(values[p.key]);
    const valid = Number.isFinite(n) && n >= 0;
    const within = valid && (p.key === 'ph' ? n >= p.min && n <= p.max : p.limit == null ? null : n <= p.limit);
    return { ...p, value: n, valid, within };
  });
}
