import request from "./request";

export function getTaskList() {
  return request({
    url: "/tasks",
    method: "get",
  });
}

export function addTask(data) {
  return request({
    url: "/tasks",
    method: "post",
    data,
  });
}


export default {
  getTaskList(params) {
    // params 可以包含 { page, pageSize, keyword }
    return request({
      url: "/tasks",
      method: "get",
      params,
    });
  },

  getTaskDetail(id) {
    return request({
      url: `/tasks/${id}`,
      method: "get",
    });
  },
   // 🆕 创建新任务
  createTask(data) {
    return request({
      url: "/tasks",
      method: "post",
      data,
    });
  },

  // 📝 更新任务
  updateTask(id, data) {
    return request({
      url: `/tasks/${id}`,
      method: "put",
      data,
    });
  },
  deleteTask(id) {
    return request({ url: `/tasks/${id}`, method: "delete" });
  },
};