/**
 * Vitest setup for Storybook interaction tests.
 *
 * Applies Storybook's global decorators, parameters, and beforeAll hooks
 * from preview.ts so that component tests run with the same context as
 * the Storybook canvas.
 *
 * Note: Storybook 10.3 detects this call and skips automatic provisioning
 * to avoid conflicts — this is intentional.
 *
 * @see https://storybook.js.org/docs/writing-tests/vitest-plugin
 */
import { setProjectAnnotations } from '@storybook/react-vite';
import { beforeAll } from 'vitest';

import * as previewAnnotations from './preview';

const annotations = setProjectAnnotations([previewAnnotations]);

beforeAll(annotations.beforeAll);
