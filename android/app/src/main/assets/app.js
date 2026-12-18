(() => {
  const startBtn = document.getElementById("startBtn");
  const resetBtn = document.getElementById("resetBtn");
  const minutesInput = document.getElementById("minutesInput");
  const timerDisplay = document.getElementById("timerDisplay");
  const statusText = document.getElementById("statusText");

  let intervalId = null;
  let remainingSeconds = getConfiguredSeconds();

  function getConfiguredSeconds() {
    const mins = Math.max(1, Math.min(180, Number(minutesInput?.value) || 25));
    return mins * 60;
  }

  function render() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    startBtn.textContent = intervalId ? "Pause" : "Start";
  }

  function stopTimer(statusLabel) {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (statusLabel) statusText.textContent = statusLabel;
    render();
  }

  startBtn.addEventListener("click", () => {
    if (intervalId) {
      stopTimer("Paused");
      return;
    }
    if (remainingSeconds <= 0) {
      remainingSeconds = getConfiguredSeconds();
    }
    statusText.textContent = "Running";
    intervalId = setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        stopTimer("Done");
        return;
      }
      render();
    }, 1000);
    render();
  });

  resetBtn.addEventListener("click", () => {
    remainingSeconds = getConfiguredSeconds();
    stopTimer("Ready");
  });

  minutesInput.addEventListener("change", () => {
    if (!intervalId) {
      remainingSeconds = getConfiguredSeconds();
      statusText.textContent = "Ready";
      render();
    }
  });

  render();
})();
