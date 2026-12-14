import { app } from "./app";

const PORT = Number(process.env.PORT) || 3001;

// شروع سرور
app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://127.0.0.1:${PORT}`);
});
