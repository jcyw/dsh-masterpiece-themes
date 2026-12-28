import { themes } from './themes.js';

export function apply(ctx) {
  const theme = ctx.get('theme');
  if (!theme) return;

  const disposers = [];
  try {
    for (const definition of themes) disposers.push(theme.register(definition));
  } catch (error) {
    for (const dispose of disposers.reverse()) dispose();
    throw error;
  }

  return () => {
    for (const dispose of disposers.reverse()) dispose();
  };
}
