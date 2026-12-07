const { getRole, hasPermission } = require("./admin");

function handleCommand(userId, command) {
  const role = getRole(userId);

  return {
    success: true,
    message: `نقش شما: ${role}`,
    command
  };
}

module.exports = { handleCommand };
