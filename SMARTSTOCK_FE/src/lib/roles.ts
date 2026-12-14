const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: 'Super Admin',
  INVENTORY_MANAGER: 'Inventory Manager',
  PURCHASE_AGENT: 'Purchase Agent',
}

export function roleLabel(role?: string | null): string {
  if (!role) {
    return 'Member'
  }
  return ROLE_LABELS[role] ?? role
}

export function displayName(user?: { fullName?: string | null; email?: string } | null): string {
  if (!user) {
    return 'SmartStock User'
  }
  return user.fullName?.trim() || user.email?.split('@')[0] || 'SmartStock User'
}
