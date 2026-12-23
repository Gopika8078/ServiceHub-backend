const appointmentStatuses = require('./appointmentStatuses');
const permissions = require('./permissions');

module.exports = {
  ...appointmentStatuses,
  ...permissions,
};
