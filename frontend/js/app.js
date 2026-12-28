const API_BASE = window.location.port === "8000" ? "" : "http://localhost:8000";

const targetButtons = document.querySelectorAll(".target-btn");
const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingStatusEl = document.getElementById("loadingStatus");
const statusMessageEl = document.getElementById("statusMessage");

function getSelectedTarget() {
  return document.querySelector(".target-btn.active")?.dataset.target ?? "";
}

function setStatus(message, isError = false) {
  statusMessageEl.textContent = message;
  statusMessageEl.classList.toggle("is-error", isError);
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  loadingStatusEl.hidden = !isLoading;
  if (isLoading) {
    copyBtn.disabled = true;
  }
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
  });
});

convertBtn.addEventListener("click", async () => {
  const text = inputTextEl.value.trim();
  const targetAudience = getSelectedTarget();

  if (!text) {
    setStatus("변환할 내용을 입력한 뒤 다시 시도해 주세요.", true);
    inputTextEl.focus();
    return;
  }

  if (!targetAudience) {
    setStatus("받는 사람을 먼저 선택해 주세요.", true);
    return;
  }

  setStatus("");
  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_audience: targetAudience,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || "말투 변환 요청을 처리하지 못했습니다.");
    }

    outputTextEl.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
    setStatus("말투 변환이 완료되었습니다.");
  } catch (error) {
    outputTextEl.value = "";
    copyBtn.disabled = true;
    setStatus(
      error.message || "서버와 통신하지 못했습니다. 백엔드 실행 상태를 확인해 주세요.",
      true
    );
  } finally {
    setLoading(false);
  }
});

copyBtn.addEventListener("click", async () => {
  const resultText = outputTextEl.value;
  if (!resultText) {
    return;
  }

  try {
    await navigator.clipboard.writeText(resultText);
    setStatus("변환된 메시지를 클립보드에 복사했습니다.");
  } catch {
    outputTextEl.select();
    document.execCommand("copy");
    setStatus("변환된 메시지를 클립보드에 복사했습니다.");
  }
});
