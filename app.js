const RAW_SCRIPT_URL = "https://raw.githubusercontent.com/your-name/your-repo/main/demo.user.js";

const FALLBACK_CODE = `// 把这里替换成你的真实脚本内容
// 如果不想在线拉取 raw 文件，也可以直接把完整代码写在这里

(function () {
  console.log("Hello from GitHub Pages");
})();`;

const codeBox = document.getElementById("codeBox");
const copyBtn = document.getElementById("copyBtn");
const rawLink = document.getElementById("rawLink");
const fileName = document.getElementById("fileName");
const statusText = document.getElementById("statusText");

function getFileName(url) {
  try {
    const pathname = new URL(url).pathname;
    const name = pathname.split("/").pop();
    return name || "script.js";
  } catch {
    return "script.js";
  }
}

async function loadScript() {
  fileName.textContent = getFileName(RAW_SCRIPT_URL);
  rawLink.href = RAW_SCRIPT_URL;

  try {
    const response = await fetch(RAW_SCRIPT_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const text = await response.text();
    codeBox.textContent = text.trim() || FALLBACK_CODE;
    statusText.textContent = "脚本已从 raw 文件加载。你现在可以直接点击一键复制。";
  } catch (error) {
    codeBox.textContent = FALLBACK_CODE;
    statusText.textContent = `raw 文件加载失败，当前显示的是本地示例代码。失败原因：${error.message}`;
  }
}

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codeBox.textContent);
    const oldText = copyBtn.textContent;
    copyBtn.textContent = "已复制";
    statusText.textContent = "代码已经复制到剪贴板。";
    window.setTimeout(() => {
      copyBtn.textContent = oldText;
    }, 1600);
  } catch (error) {
    statusText.textContent = `复制失败：${error.message}`;
  }
});

loadScript();
