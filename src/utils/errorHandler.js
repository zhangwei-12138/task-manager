import emitter from './emitter';

export function registerGlobalErrorHandler(app){
    app.config.errorHandler = (err, instance, info) => {
        console.error("Vue全局错误捕获:", err);
        emitter.emit("show-message", { text: err.message, type: "error" });
    };
    window.addEventListener('error',(e)=>{
        console.error("全局错误捕获:", e);
        emitter.emit("show-message", { text: e.message, type: "error" });
    })
    window.addEventListener('unhandledrejection',(e)=>{
        emitter.emit("show-message", {
             text: e.reason?.message || "未处理的Promise拒绝:",
             type: "error" 
        });
    })


}
