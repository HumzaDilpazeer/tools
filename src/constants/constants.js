export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001/api';

export const ROUTES = {
  HOME: '/',
  TOOLS: '/tools',
  ABOUT: '/about',
  CONTACT: '/contact',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
};

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/user/profile',
  TOOLS: '/tools',
  TOOL_DETAIL: '/tools',
  CONTACT: '/contact',
  IMAGE_TO_PDF: '/file-tools/image-to-pdf',
  IMAGE_COMPRESS: '/file-tools/image-compress',
  FILE_UPLOAD: '/file-tools/upload',
};

export const TOOL_CATEGORIES = ['Converters', 'Text Tools', 'Developer Tools', 'Image Tools', 'Calculators'];

export const TOOLS = [
  { id: 1, title: 'Word Counter', slug: 'word-counter', category: 'Text Tools', description: 'Count words, characters, sentences, and paragraphs.', mode: 'frontend' },
  { id: 2, title: 'JSON Formatter', slug: 'json-formatter', category: 'Developer Tools', description: 'Format and validate JSON data.', mode: 'frontend' },
  { id: 3, title: 'Base64 Converter', slug: 'base64-converter', category: 'Developer Tools', description: 'Encode and decode Base64 strings.', mode: 'frontend' },
  { id: 4, title: 'Password Generator', slug: 'password-generator', category: 'Developer Tools', description: 'Generate strong and secure passwords.', mode: 'frontend' },
  { id: 5, title: 'Case Converter', slug: 'case-converter', category: 'Text Tools', description: 'Convert text to uppercase, lowercase, title case, and more.', mode: 'frontend' },
  { id: 6, title: 'Character Counter', slug: 'character-counter', category: 'Text Tools', description: 'Analyze characters, spaces, lines, and reading time.', mode: 'frontend' },
  { id: 7, title: 'JSON Validator', slug: 'json-validator', category: 'Developer Tools', description: 'Validate JSON and find parse errors quickly.', mode: 'frontend' },
  { id: 8, title: 'URL Encoder / Decoder', slug: 'url-encoder-decoder', category: 'Converters', description: 'Encode and decode URL-safe text values.', mode: 'frontend' },
  { id: 9, title: 'Image to PDF', slug: 'image-to-pdf', category: 'Image Tools', description: 'Convert uploaded images into a downloadable PDF.', mode: 'backend' },
  { id: 10, title: 'Image Compressor', slug: 'image-compressor', category: 'Image Tools', description: 'Compress uploaded images on the backend.', mode: 'backend' },
];
