const btn = document.createElement("button");
btn.innerText = "DSA Help";
btn.style = `
 position: fixed;
 bottom: 20px;
 right: 20px;
 padding: 10px 15px;
 border-radius: 20px;
 border: none;
 background: #0a66c2;
 color: white;
 z-index: 999999;
 cursor: pointer;
`;

document.body.appendChild(btn);

let iframe;

btn.onclick = () => {
  if (iframe) {
    iframe.remove();
    iframe = null;
  } else {
    iframe = document.createElement("iframe");
    iframe.src = "https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/03/06/20260103061556-BIN2EKF8.json";
    iframe.style = `
      position: fixed;
      bottom: 70px;
      right: 20px;
      width: 350px;
      height: 500px;
      border: none;
      border-radius: 12px;
      box-shadow: 0 0 10px rgba(0,0,0,0.3);
      z-index: 999999;
    `;
    document.body.appendChild(iframe);
  }
};

document.addEventListener("mouseup", () => {
  const selected = window.getSelection().toString();
  if (selected.length > 100) {
    localStorage.setItem("leetcode_problem", selected);
  }
});
