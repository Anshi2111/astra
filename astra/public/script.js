const promptEl = document.getElementById("prompt");
const generateBtn = document.getElementById("generate");
const resetBtn = document.getElementById("reset");
const previewImg = document.getElementById("preview");
const previewBox = document.getElementById("previewBox");
const downloadLink = document.getElementById("download");
const responseCard = document.getElementById("responseCard");
const responseBody = document.getElementById("responseBody");

function showPreviewImage(src) {
  previewImg.style.display = "";
  previewImg.src = src;
  downloadLink.style.display = "inline-block";
  downloadLink.href = src;
}

function hidePreview() {
  previewImg.style.display = "none";
  previewImg.src = "";
  downloadLink.style.display = "none";
  downloadLink.href = "#";
}

// Helper: convert array-buffer blob from server into an object URL
async function blobFromResponse(res) {
  const buf = await res.arrayBuffer();
  const blob = new Blob([buf]);
  return URL.createObjectURL(blob);
}

generateBtn.addEventListener("click", async () => {
  const prompt = promptEl.value.trim();
  if (!prompt) return alert("Please enter a prompt.");

  // UI state
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    // If server returned a non-JSON (image bytes directly), treat as blob
    const contentType = res.headers.get("content-type") || "";
    console.log("Response content-type:", contentType, "status:", res.status);

    if (contentType.startsWith("image/")) {
      // server returned raw image bytes — create a blob URL
      const url = await blobFromResponse(res);
      console.log("Got image blob from server, created object URL:", url);
      showPreviewImage(url);
      responseCard.style.display = "none";
      return;
    }

    // Otherwise parse JSON and inspect its shape
    const data = await res.json();
    console.log("/api/generate JSON response:", data);

    // Common case 1: direct public URL
    if (data.imageUrl && typeof data.imageUrl === "string") {
      // may be data URL or https URL
      showPreviewImage(data.imageUrl);
      responseCard.style.display = "none";
      return;
    }

    // Common case 2: provider returns base64 nested (OpenAI style)
    // e.g., data.data[0].b64_json or data.data?.[0]?.b64_json
    if (data.data && Array.isArray(data.data) && data.data[0]?.b64_json) {
      const b64 = data.data[0].b64_json;
      const dataUrl = `data:image/png;base64,${b64}`;
      showPreviewImage(dataUrl);
      responseCard.style.display = "none";
      return;
    }

    // Common case 3: replicate-style output array
    // e.g., { output: ["https://..."] } or { output: "..." }
    if (data.output) {
      const out = Array.isArray(data.output) ? data.output[0] : data.output;
      if (out) {
        showPreviewImage(out);
        responseCard.style.display = "none";
        return;
      }
    }

    // Common case 4: server returned raw object with nested URL (inspect)
    if (data.raw) {
      // you may want to inspect data.raw in console
      console.log("Server returned raw object; inspecting:", data.raw);
      // try common nested fields
      const maybeUrl = data.raw.image_url || data.raw.url || data.raw.output?.[0];
      if (maybeUrl) {
        showPreviewImage(maybeUrl);
        responseCard.style.display = "none";
        return;
      }
    }

    // Fallback: show JSON in the response card so you can see what's coming back
    responseCard.style.display = "";
    responseBody.textContent = JSON.stringify(data, null, 2);
    hidePreview();
    alert("Image generated but frontend couldn't detect the image URL automatically. See the 'AI RESPONSE' card for details (and check console).");

  } catch (err) {
    console.error("Generation error:", err);
    alert("Network/server error. Check console for details.");
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate";
    // Save prompt to last-3 in localStorage (Learning Your Style)
    try {
      const last = JSON.parse(localStorage.getItem("lastPrompts") || "[]");
      last.push(prompt);
      localStorage.setItem("lastPrompts", JSON.stringify(last.slice(-3)));
    } catch (e) {}
  }
});

resetBtn.addEventListener("click", () => {
  promptEl.value = "";
  hidePreview();
  responseCard.style.display = "none";
});
