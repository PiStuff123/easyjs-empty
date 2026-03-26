const used = new Set();

const easy = {
  use(plugin) {
    if (typeof plugin !== "function") {
      throw new TypeError("easy.use(plugin) expects a function");
    }
    if (used.has(plugin)) return easy;
    used.add(plugin);
    plugin(easy);
    return easy;
  }
};

export default easy;
export const use = easy.use;
