// Map 用来存储事件名 -> [回调函数列表]
const events = new Map();

export default {
  // 订阅事件
  on(eventName, handler) {
    // 如果事件不存在，则创建一个空数组
    if (!events.has(eventName)) {
      events.set(eventName, []);
    }
    // 将回调函数添加到事件的回调函数列表中
    events.get(eventName).push(handler);
  },

  // 发布事件
  emit(eventName, ...args) {
    // 如果事件存在回调函数列表，则调用所有回调函数
    if (events.has(eventName)) {
      events.get(eventName).forEach(handler => handler(...args));
    }
  },

  // 取消订阅事件
   off(eventName, handler) {
    const handlers = events.get(eventName);
    if (!handlers) return;
    const index = handlers.indexOf(handler);
    if (index !== -1) handlers.splice(index, 1);
  },


  // 清除所有事件
  clear() {
    events.clear();
  }

};