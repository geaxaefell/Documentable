from fastapi import FastAPI
from fastapi.responses import FileResponse
app = FastAPI()
@app.get("/")
async def page():
    return FileResponse("main.html", media_type="text/html")
@app.get("/script.js")
async def main():
    return FileResponse("script.js", media_type="text/javascript")
@app.get("/favicon.ico")
async def codyy():
    return FileResponse("codyy.ico", media_type="image/x-icon")
