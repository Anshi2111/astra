# 🌌 Astra – AI Image Generator

**Astra** is a full-stack AI image generator web app built using **Node.js**, **Express**, **HTML/CSS/JS**, and the **Replicate API**.  
Users can enter a text prompt, and Astra generates a high-quality AI image in seconds.

---

## ✨ Features

- 🔥 Generate images from text prompts  
- 💬 Clean UI with live preview  
- ⚡ Fast backend built with Express  
- 🔐 Secure environment variables using `.env`  
- 🌐 Fully deployed on Render  
- 🎨 Supports multiple AI models: Flux, Stable Diffusion, SDXL & more  

---

## 🛠️ Tech Stack  

### **Frontend**
- HTML  
- CSS  
- JavaScript  

### **Backend**
- Node.js  
- Express.js  
- CORS  
- Dotenv  

### **AI / Image Generation**
- **Replicate API**

**Models Supported:**
- `stability-ai/stable-diffusion-2-1` (free)  
- `black-forest-labs/flux-1.1-pro` (paid)  

---

## 📁 Project Structure

```
Astra/
│── public/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
│── server.js
│── package.json
│── .env (not committed)
│── .gitignore
│── README.md
```

---

## ⚙️ Setup Instructions (Local)

### 1️⃣ Clone the Repository
```
git clone (https://github.com/Anshi2111/astra)
cd astra
```
### 2️⃣ Install Dependencies
```
npm install
```

### 3️⃣ Create `.env` File

Create a file named **.env** in the root directory:
REPLICATE_API_TOKEN=api token
REPLICATE_MODEL_VERSION=model taken
PORT=3000


⚠️ **Do NOT commit `.env` to GitHub.**

### 4️⃣ Start the Server

```
npm start
```

Server runs at:  
👉 http://localhost:3000/

---

## 🌐 Deployment (Render)

1. Connect your GitHub repository  
2. Create a **Web Service**  
3. Settings:
```
Runtime: Node
Build Command: npm install
Start Command: npm start
```

4. Add Environment Variables:
- `REPLICATE_API_TOKEN`
- `REPLICATE_MODEL_VERSION`

💥 Deploy and enjoy!

---

## 🚧 Known Issues / Notes

- Flux model requires **paid credits** → use SD 2.1 for free usage  
- Ensure `.env` is **never uploaded** to GitHub  
- If images don’t appear:
  - Check server logs  
  - Verify API token  
  - Confirm model version  
  - Ensure output URL returned by Replicate is valid  

---

## 🤝 Contributing

Feel free to fork the project and improve:
- UI/UX  
- Animations  
- Additional models  
- Backend logic  

Contributions are always welcome! 💜

---

## 💙 

Built with curiosity, persistence, and a whole lot of debugging 💫

---




