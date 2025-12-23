# 🎤 Mic Test App

A simple microphone testing web app built with **React + TypeScript + Vite**.  
This project demonstrates browser microphone access, basic media device handling, and clean state-based UI flow.

---

## 🚀 Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Browser Web APIs (`navigator.mediaDevices`)

---

## ⚙️ Setup Instructions

Follow these steps to run the project locally:

```bash
# 1. Clone the repository
git clone <your-repo-url>

# 2. Go to project directory
cd mic-test-app

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
````

The app will run on:

```
http://localhost:5173
```

---

## 🧠 How Mic Testing Works

The microphone testing flow is intentionally simple and browser-safe.

### Step 1: Check Microphone Access

* User clicks **Check Microphone**
* App requests permission using:

```ts
navigator.mediaDevices.getUserMedia({ audio: true })
```

* States handled:

  * ✅ Allowed → user can proceed
  * ❌ Denied → error message shown
  * 🔒 Permanently blocked → browser instructions shown

---

### Step 2: Record Sample Audio

* A fixed sentence is displayed:

> "Hello, this is a microphone test"

* User clicks **Start Recording**
* Audio is recorded for **5 seconds**
* Recording stops automatically

---

### Step 3: Result State

After recording:

* ✅ Mic permission confirmed
* ✅ Audio captured successfully
* 🎧 User can replay the recorded audio
* 🔁 User can retry the mic test per recording

---

## 🖼️ Screenshots

> Add screenshots here before submission

![Homepage](./public/image.png)

![Mic permission deenied](./public/image-1.png)

![Mic permission allowed](./public/image-2.png)

![Recording in progress](./public/image-4.png)

![Results](./public/image-3.png)

Suggested screenshots:

* Homepage
* Mic permission request screens
* Recording in progress
* Recording result with replay & retry
