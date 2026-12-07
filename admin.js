const config = require("./config");

function getRole(userId) {
  userId = String(userId);

  if (config.ownerId && userId === String(config.ownerId)) {
    return "مالک";
  }

  if (config.specialAdmins.includes(userId)) {
    return "ادمین ویژه";
  }

  if (config.admins.includes(userId)) {
    return "ادمین";
  }

  return "کاربر عادی";
}

function hasPermission(userId, permission) {
  const role = getRole(userId);

  if (role === "مالک") return true;

  const permissions = {
    "ادمین ویژه": [
      "manage_members",
      "delete_messages",
      "warn_members"
    ],
    "ادمین": [
      "warn_members",
      "delete_messages"
    ]
  };

  return permissions[role]?.includes(permission) || false;
}

module.exports = { getRole, hasPermission };
