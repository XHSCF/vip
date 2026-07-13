/*
 * 仅用于本人 App 的会员鉴权测试
 * 目标接口：vipIndex、advertVipIndex
 */

let body = $response.body;

try {
  const obj = JSON.parse(body);
  const data = obj.results;

  if (data && typeof data === "object") {
    data.vipStatus = "VIP";

    if ("expiredDate" in data) {
      data.expiredDate = "2099-12-31";
    }

    if ("willExpireDays" in data) {
      data.willExpireDays = 36500;
    }

    if ("expiredDays" in data) {
      data.expiredDays = 36500;
    }

    data.isVip = true;
    data.vip = true;
  }

  $done({
    body: JSON.stringify(obj)
  });
} catch (error) {
  console.log("VIP 测试脚本错误：" + error);
  $done({ body });
}
