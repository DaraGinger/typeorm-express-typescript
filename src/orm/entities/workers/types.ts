export const POSITIONS = [
  'FOREMAN',
  'MASON',
  'CARPENTER',
  'ELECTRICIAN',
  'PLUMBER',
  'PAINTER',
  'WELDER',
  'LABORER',
] as const;
export type Position = typeof POSITIONS[number];

export const PAYMENT_TYPES = ['HOURLY', 'DAILY', 'MONTHLY', 'PIECEWORK'] as const;
export type PaymentType = typeof PAYMENT_TYPES[number];

export const WORKER_FIELDS = [
  'userId',
  'firstName',
  'lastName',
  'middleName',
  'phoneNumber',
  'position',
  'paymentType',
  'rate',
  'hireDate',
  'terminationDate',
] as const;

export const USER_PUBLIC_FIELDS = ['user.id', 'user.email', 'user.username', 'user.name', 'user.role'];
