export const toStr = (value: unknown): string => (value === undefined || value === null ? '' : String(value).trim());

export const isSent = (value: unknown): boolean => value !== undefined;

export const DATE_OPTIONS = { format: 'YYYY-MM-DD', strictMode: true, delimiters: ['-'] };
