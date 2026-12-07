const bot = require("./rubika");

async function test() {
  try {
    console.log("در حال اتصال به روبیکا...");

    const info = await bot.getMe();

    console.log("✅ اتصال موفق بود!");
    console.log("اطلاعات ربات:");
    console.log(info);
  } catch (error) {
    console.log("❌ اتصال ناموفق بود:");
    console.log(error.message);
  }
}

test();
