(function () {
  const $ = (selector) => document.querySelector(selector);

  function saveProfile(name, idNumber, subject) {
    localStorage.setItem("demoExamProfile", JSON.stringify({
      name: name.trim(),
      idNumber: idNumber.trim(),
      subject: subject || "CET-4"
    }));
  }

  function loadProfile() {
    try {
      return JSON.parse(localStorage.getItem("demoExamProfile") || "{}");
    } catch {
      return {};
    }
  }

  const loginForm = $("#loginForm");
  if (loginForm) {
    const captchaButton = $("#refreshCaptcha");
    const codes = ["F8tc", "K6pQ", "M3rL", "T9sA"];
    let codeIndex = 0;

    captchaButton.addEventListener("click", () => {
      codeIndex = (codeIndex + 1) % codes.length;
      captchaButton.textContent = codes[codeIndex];
    });

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      saveProfile($("#name").value, $("#idNumber").value, "CET-4");
      window.location.href = "query.html";
    });
  }

  const queryForm = $("#queryForm");
  if (queryForm) {
    const profile = loadProfile();
    $("#queryName").value = profile.name || "";
    $("#queryId").value = profile.idNumber || "";
    $("#examSubject").value = profile.subject || "";

    queryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const subject = $("#examSubject").value;
      saveProfile($("#queryName").value, $("#queryId").value, subject);
      window.location.href = "result.html";
    });
  }

  const scoreRows = $("#scoreRows");
  if (scoreRows) {
    const profile = loadProfile();
    const subject = profile.subject || "CET-4";
    const subjectLabel = subject === "CET-6"
      ? "全国大学英语六级考试(CET6)成绩列表"
      : "全国大学英语四级考试(CET4)成绩列表";

    $("#resultTitle").textContent = subjectLabel;
    $("#resultName").textContent = profile.name || "演示姓名";
    $("#resultId").textContent = profile.idNumber || "000000000000000000";

    const rows = [
      ["2026年上半年", "河南科技学院", "648", "--", "查看详情　下载成绩单"],
      ["2024年上半年", "河南科技学院", "676", "--", "查看详情　下载成绩单"],
      ["2023年下半年", "河南科技学院", "621", "--", "查看详情　下载成绩单"],
      ["2023年上半年", "河南科技学院", "693", "--", "查看详情　下载成绩单"]
    ];

    scoreRows.innerHTML = rows.map((row) => `
      <tr>
        <td>${row[0]}</td>
        <td>${row[1]}</td>
        <td>${row[2]}</td>
        <td>${row[3]}</td>
        <td><a href="#">${row[4]}</a></td>
      </tr>
    `).join("");

    $("#downloadDemo").addEventListener("click", () => {
      alert("这是静态演示页面，没有真实成绩单可下载。");
    });
  }
})();
