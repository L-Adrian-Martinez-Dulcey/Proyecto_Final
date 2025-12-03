'use client';

const GENRES = [
  'Fantasía',
  'Romance',
  'Ciencia ficción',
  'Terror',
  'Misterio',
  'Histórica',
  'Aventura',
  'Biografía',
  'Autodesarrollo',
  'Poesía',
];

export default function GenrePicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (genres: string[]) => void;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {GENRES.map((g) => (
        <label key={g} style={{ fontSize: 14 }}>
          <input
            type="checkbox"
            checked={selected.includes(g)}
            onChange={(e) => {
              if (e.target.checked) {
                if (selected.length < 3) onChange([...selected, g]);
              } else {
                onChange(selected.filter((x) => x !== g));
              }
            }}
          />
          {g}
        </label>
      ))}
      <p style={{ width: '100%', margin: 0, fontSize: 12 }}>
        Elige 3 géneros ({selected.length}/3)
      </p>
    </div>
  );
}