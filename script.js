const encourageBtn = document.getElementById("encourageBtn");
const tip = document.getElementById("tip");

const messages = [
  "你已经开始把想法变成作品了，这就是最重要的一步。",
  "从一个本地主页开始，也是在认真搭建自己的长期价值。",
  "会提需求、会修改、会验证效果，你已经在真正使用 AI 了。",
  "继续一点点往前做，这个主页会慢慢变成你的个人网站。"
];

encourageBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * messages.length);
  tip.textContent = messages[randomIndex];
});
