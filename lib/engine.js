/* Computer X 本地媒体引擎：在浏览器里把 MP3 / AAC 编码器注册到 mediabunny */
(function(){
  try {
    var MB = window.__MB__;
    if (!MB) { window.MB_LOAD_ERROR = "媒体引擎加载失败"; return; }
    if (typeof MB.registerMp3Encoder === "function") MB.registerMp3Encoder();
    if (typeof MB.registerAacEncoder === "function") MB.registerAacEncoder();
    window.MB = MB;
  } catch (e) {
    window.MB_LOAD_ERROR = "媒体引擎初始化失败：" + (e && e.message || e);
  }
})();
