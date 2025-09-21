from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from playwright.async_api import async_playwright
import uvicorn

app = FastAPI()

@app.post("/fetch")
async def fetch_data(request: Request):
    body = await request.json()
    username = body.get("username")
    password = body.get("password")

    async with async_playwright() as p:
        browser = await p.firefox.launch(headless=True)
        page = await browser.new_page()
        await page.goto("https://twitter.com/login")
        await page.fill('input[name="text"]', username)
        await page.keyboard.press("Enter")
        await page.fill('input[name="password"]', password)
        await page.keyboard.press("Enter")
        await page.wait_for_load_state("networkidle")

        # Şimdilik test verisi döndürülüyor
        tweets = [
            {"time": "10:15"},
            {"time": "11:30"},
            {"time": "14:00"}
        ]
        users = [
            {"user": "Ahmet", "likes": [True, False, True]},
            {"user": "Mehmet", "likes": [True, True, True]},
            {"user": "Ayşe", "likes": [False, False, True]}
        ]
        await browser.close()
        return JSONResponse({"tweets": tweets, "users": users})

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)