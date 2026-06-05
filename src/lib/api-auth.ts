export function verifyAdmin(request: Request): boolean {
  const password = request.headers.get('x-admin-password');
  const adminPassword = process.env.ADMIN_PASSWORD || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '*#B4r*#12@@';
  return password === adminPassword;
}
