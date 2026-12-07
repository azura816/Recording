// ===== 旅账 配置文件 =====
// 只需改这一个文件。改完上传到 GitHub，你和伴侣打开链接就自动连上同一个账本。
window.APP_CONFIG = {
  // Supabase 项目地址和 anon key（Supabase 后台 → Project Settings → API）
  // 留空 = 只存在本机，不同步
  supabaseUrl: "https://jfyptjuqfyiglgmbxqoj.supabase.co",
  supabaseAnonKey: "sb_publishable_peu8V-61MuVS_CxR8f9exA_ANtJ2klm",

  // 你们两人共用的"空间代码"，随便起，越难猜越好，例如 "azura-trip-8k3p"
  space: "azura-trip-8zapjl",

  // 两位成员的名字（第一位是你）
  members: ["Azura", "Jacky"],

  // 默认币种
  defaultCurrency: "HKD",

  // 攻略编辑密码：在 App「设置」里输入后，这台手机才能新建/修改攻略
  editorPin: "2468"
};
