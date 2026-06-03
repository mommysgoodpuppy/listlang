export function stringLength(value) {
  return value.length;
}

export function charAt(value, index) {
  if (index < 0 || index >= value.length) {
    return "";
  }

  return value[index];
}

export function isNameChar(value) {
  return /^[A-Za-z]$/.test(value);
}

export function isSymbolChar(value) {
  return /^[^\s\[\]A-Za-z]$/.test(value);
}
