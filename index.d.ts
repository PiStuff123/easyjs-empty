declare const easy: {
  use(plugin: (easy: typeof easy) => void): typeof easy;
};

export default easy;
export function use(plugin: (easy: typeof easy) => void): typeof easy;
