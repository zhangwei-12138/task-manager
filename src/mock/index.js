// src/mock/index.js
import Mock from "mockjs";

// 模拟任务数据
let taskList = [];
for (let i = 1; i <= 30; i++) {
  taskList.push({
    id: i,
    title: `任务 ${i}`,
    description: `这是第 ${i} 个测试任务`,
  });
}

// 登录接口
Mock.mock("/user/login", "post", (options) => {
  const { username, password } = JSON.parse(options.body);
  if (username === "admin" && password === "123456") {
    return {
      code: 200,
      message: "登录成功",
      data: {
        token: "fake-token-123",
        refreshToken: "fake-refresh-456",
        username: "admin",
      },
    };
  }
  return { code: 401, message: "用户名或密码错误" };
});

// 刷新 token 接口
Mock.mock("/user/refresh", "post", {
  code: 200,
  message: "Token 已刷新",
  data: { token: "fake-token-789" },
});

// 获取任务列表接口（分页 + 搜索）
Mock.mock(/\/tasks\?[\s\S]*/, "get", (options) => {
  const url = new URL("http://localhost" + options.url);
  const page = Number(url.searchParams.get("page")) || 1;
  const pageSize = Number(url.searchParams.get("pageSize")) || 5;
  const keyword = url.searchParams.get("keyword") || "";

  let filtered = taskList.filter((task) =>
    task.title.includes(keyword)
  );

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    code: 200,
    data: filtered.slice(start, end),
    total: filtered.length,
  };
});

// 获取任务详情接口
Mock.mock(/\/tasks\/\d+/, "get", (options) => {
  const id = Number(options.url.match(/\/tasks\/(\d+)/)[1]);
  const task = taskList.find((t) => t.id === id);
  if (task) return { code: 200, data: task };
  return { code: 404, message: "任务不存在" };
});

// 创建任务接口
Mock.mock("/tasks", "post", (options) => {
  const newTask = JSON.parse(options.body);
  newTask.id = taskList.length + 1;
  taskList.push(newTask);
  return { code: 200, message: "创建成功", data: newTask };
});