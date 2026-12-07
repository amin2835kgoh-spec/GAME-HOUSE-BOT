const token = require("./token");

const API = "https://botapi.rubika.ir/v3";

async function request(method, data) {
  const options = {
    method: "POST"
  };

  if (data && Object.keys(data).length > 0) {
    options.headers = {
      "Content-Type": "application/json"
    };
    options.body = JSON.stringify(data);
  }

  const response = await fetch(
    `${API}/${encodeURIComponent(token)}/${method}`,
    options
  );

  const body = await response.text();
  console.log("HTTP:", response.status);
  console.log("پاسخ روبیکا:", body);

  const result = JSON.parse(body);

  if (!response.ok || result.status !== "OK") {
    throw new Error(result.status_det || result.status);
  }

  return result.data;
}

async function getMe() {
  return request("getMe");
}

module.exports = { request, getMe };
