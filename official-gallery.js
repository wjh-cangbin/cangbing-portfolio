const modules = [
  {
    title: "首页与计划",
    description: "首页汇总今日待办和进度。打开计划，可以在日视图与周视图之间切换，或给任务安排时间。",
    steps: [
      ["查看首页", "同时看到今日进度、待办和记录入口。", "official-xiaomi-home", "小米 14 真机 · 首页"],
      ["浏览日视图", "按日期查看任务和当天的安排。", "official-xiaomi-day", "小米 14 真机 · 计划日视图"],
      ["浏览周视图", "在一周范围查看任务，统筹要做的事。", "official-android-week", "Android 正式版 · 计划周视图（模拟器）"],
      ["查看电脑端计划", "侧栏保留各模块入口，宽屏用于集中规划。", "official-win-plan", "Windows 正式版 · 计划日视图"],
      ["新建任务", "填写名称、所属周和计划时段，也可套用预设。", "official-win-task", "Windows 正式版 · 新建任务界面局部"],
      ["设置手机任务", "在 Android 上设置计划时段、截止时间及提醒。", "official-xiaomi-task", "小米 14 真机 · 新建任务"]
    ]
  },
  {
    title: "随手记",
    description: "从首页切到随手记，写下一段当天的记录。已经保存的内容可以在日记列表里翻看。",
    steps: [
      ["打开随手记", "在首页切换「随手记」，直接开始记录。", "official-win-journal", "Windows 正式版 · 随手记区域"],
      ["手机上的记录入口", "在手机首页同样可以记录当天的想法。", "official-android-journal-entry", "Android 正式版 · 随手记（模拟器）"],
      ["查看日记列表", "在「我的」里找到按条保存的日记。", "official-android-journal-list", "Android 正式版 · 日记列表（模拟器）"]
    ]
  },
  {
    title: "动漫",
    description: "记录已经看过或想看的作品。可以搜索作品、手动建档，也可以保存自己的评分和评价。",
    steps: [
      ["浏览动漫库", "在全部、正在追和已看过之间切换，查看作品和评分。", "official-xiaomi-anime", "小米 14 真机 · 动漫库"],
      ["搜索或手动添加", "搜索作品资料，也可以从当前页面手动建立条目。", "official-xiaomi-anime-search", "小米 14 真机 · 动漫搜索"]
    ]
  },
  {
    title: "重要日子",
    description: "把生日和纪念日集中记录，并按需要设置重复和提醒。",
    steps: [
      ["打开重要日子", "从生活入口进入，查看已经记下的日期。", "official-android-dates", "Android 正式版 · 重要日子（模拟器）"],
      ["设置重复与提醒", "选择日期类型、公历或农历，每年重复以及提醒时间。", "official-android-dates-editor", "Android 正式版 · 新增重要日子（模拟器）"]
    ]
  },
  {
    title: "健身",
    description: "先安排训练计划，再逐组记录重量和次数。组间可以计时休息，结束后可查看训练历史。",
    steps: [
      ["浏览训练计划", "在宽屏界面查看计划、动作和休息时长。", "official-win-workout", "Windows 正式版 · 健身计划"],
      ["设置训练动作", "为动作设置组数、休息时间和每组目标。", "official-android-workout-actions", "Android 正式版 · 新建训练计划（模拟器）"],
      ["逐组执行和计时", "在训练执行页勾选完成的组，使用组间计时。", "official-android-workout-run", "Android 正式版 · 训练执行（模拟器）"]
    ]
  },
  {
    title: "音乐",
    description: "在手机导入演奏视频并保存在本机，方便回看自己的练习。",
    steps: [
      ["在生活页找到吉他", "从底部「生活」进入音乐记录。", "official-xiaomi-life", "小米 14 真机 · 生活入口"],
      ["打开演奏视频库", "点「导入演奏视频」添加本机视频。", "official-android-music", "Android 正式版 · 吉他视频库（模拟器）"]
    ]
  }
];

const byId = (id) => document.getElementById(id);
const moduleStrip = byId("modules");
const stepStrip = byId("steps");
const preview = byId("preview");
const dialog = byId("lightbox");
let currentModule = 0;
let currentStep = 0;

function chooseStep(index) {
  currentStep = index;
  const [, , asset, caption] = modules[currentModule].steps[index];
  preview.src = "./" + asset + ".webp";
  preview.alt = caption;
  byId("shot-caption").textContent = caption;
  [...stepStrip.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
}

function chooseModule(index) {
  currentModule = index;
  const item = modules[index];
  byId("feature-title").textContent = item.title;
  byId("feature-overview").textContent = item.description;
  [...moduleStrip.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  stepStrip.replaceChildren();
  item.steps.forEach(([name, description], stepIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    const title = document.createElement("strong");
    title.textContent = name;
    const note = document.createElement("small");
    note.textContent = description;
    button.append(title, note);
    button.addEventListener("click", () => chooseStep(stepIndex));
    stepStrip.append(button);
  });
  chooseStep(0);
}

modules.forEach(({title}, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = title;
  button.addEventListener("click", () => chooseModule(index));
  moduleStrip.append(button);
});

byId("zoom").addEventListener("click", () => {
  const [, , asset, caption] = modules[currentModule].steps[currentStep];
  const image = byId("zoom-image");
  image.src = "./" + asset + ".webp";
  image.alt = caption;
  byId("zoom-title").textContent = caption;
  dialog.showModal();
});

byId("close-zoom").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});

chooseModule(0);

