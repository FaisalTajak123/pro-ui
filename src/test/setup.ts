/**
 * Unit-test setup for @vpop/ui.
 *
 * 1. Extends Vitest's expect with @testing-library/jest-dom matchers so that
 *    assertions like toBeInTheDocument(), toHaveClass(), and toBeDisabled()
 *    work inside *.test.{ts,tsx} files without additional imports.
 *
 * 2. Registers an afterEach cleanup hook so @testing-library/react unmounts
 *    the rendered component after every test, preventing DOM leakage between
 *    tests (needed because vitest globals are off by default).
 *
 * @see https://github.com/testing-library/jest-dom#with-vitest
 * @see https://testing-library.com/docs/react-testing-library/api#cleanup
 */
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);
