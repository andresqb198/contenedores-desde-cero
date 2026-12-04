from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def root():
    return {"message": "Hello from a container!"}


if __name__ == "__main__":
    # Dentro de un contenedor hay que escuchar en 0.0.0.0, no en 127.0.0.1:
    # si no, el puerto publicado con -p no podrá alcanzar la aplicación.
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
