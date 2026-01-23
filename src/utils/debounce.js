// ⚡ Bolt: A simple debounce utility to prevent excessive function calls.
export default function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, ms);
  };
}
