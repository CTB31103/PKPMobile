export const colorFormatter = (color?: string) => {
  if (color === 'primary') return '#008BF8';
  if (color === 'secondary') return '#2E4057';
  if (color === 'teritiary') return '#DD0426';
  if (color === 'primary-opaque') return '#008df884';
  if (color === 'secondary-opaque') return '#2e405789';
  if (color === 'teritiary-opaque') return '#dd042584';
  if (color === 'off-light') return '#f7f7ff';
  if (color === 'light') return '#f8fbff';
  if (color === 'white') return '#ffffff';
  return color;
};
