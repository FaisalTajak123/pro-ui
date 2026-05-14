/**
 * Storybook preview configuration for @vpop/ui.
 *
 * Applies global styles, DaisyUI theme switching via the toolbar,
 * and syncs canvas backgrounds with the active theme.
 *
 * @see https://storybook.js.org/docs/configure#configure-story-rendering
 */
import type { Preview } from '@storybook/react-vite';

import '../src/styles/globals.css';

/**
 * DaisyUI themes available in the library's globals.css.
 * Consumers can override this set in their own Tailwind config.
 */
const DAISY_THEMES = ['light', 'dark', 'corporate', 'business', 'nord', 'sunset'] as const;

/**
 * DaisyUI base-100 values for each theme — used to sync the Storybook canvas
 * background with the active theme so dark themes render on a dark canvas.
 */
const THEME_BACKGROUNDS: Record<(typeof DAISY_THEMES)[number], string> = {
  light: '#ffffff',
  dark: '#1d232a',
  corporate: '#ffffff',
  business: '#1c1c1c',
  nord: '#eceff4',
  sunset: '#1a1626',
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'DaisyUI theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: DAISY_THEMES.map((t) => ({ value: t, title: t })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme || 'light') as (typeof DAISY_THEMES)[number];
      document.documentElement.setAttribute('data-theme', theme);

      // Sync the canvas background with the active DaisyUI theme so dark
      // themes are evaluated against a dark background rather than white.
      document.body.style.backgroundColor = THEME_BACKGROUNDS[theme] ?? '#ffffff';

      return Story();
    },
  ],
};

export default preview;
