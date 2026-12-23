const PERMISSIONS = Object.freeze({
  BUSINESS_VIEW: 'business.view',
  BUSINESS_UPDATE: 'business.update',
  TEAM_VIEW: 'team.view',
  TEAM_MANAGE: 'team.manage',
  STAFF_VIEW: 'staff.view',
  STAFF_MANAGE: 'staff.manage',
  SERVICES_VIEW: 'services.view',
  SERVICES_MANAGE: 'services.manage',
  APPOINTMENTS_VIEW_ALL: 'appointments.view_all',
  APPOINTMENTS_VIEW_ASSIGNED: 'appointments.view_assigned',
  APPOINTMENTS_CREATE: 'appointments.create',
  APPOINTMENTS_UPDATE: 'appointments.update',
  APPOINTMENTS_CANCEL: 'appointments.cancel',
  CUSTOMERS_VIEW: 'customers.view',
  CUSTOMERS_MANAGE: 'customers.manage',
  REPORTS_VIEW: 'reports.view',
  BILLING_VIEW: 'billing.view',
  BILLING_MANAGE: 'billing.manage',
  PLATFORM_BUSINESSES_MANAGE: 'platform.businesses.manage',
});

const PERMISSION_CODES = Object.freeze(Object.values(PERMISSIONS));

const SYSTEM_ROLES = Object.freeze({
  SUPER_ADMIN: 'Super Admin',
  BUSINESS_OWNER: 'Business Owner',
  MANAGER: 'Manager',
  STAFF: 'Staff',
  CUSTOMER: 'Customer',
});

module.exports = { PERMISSIONS, PERMISSION_CODES, SYSTEM_ROLES };
