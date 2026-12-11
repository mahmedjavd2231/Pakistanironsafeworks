import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Plain-JS 3D builder engine ported from the approved sample; typed via engine.d.ts.
  { ignores: ['components/site/builder/engine.js'] },
  ...compat.extends('next/core-web-vitals'),
];

export default eslintConfig;
