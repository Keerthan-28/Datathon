from pydantic import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "datathon2k25-backend"
    MODEL_PATH: str = "../ml/saved_models/baseline_credit_model.pkl"
    OPENAI_API_KEY: str | None = None
    HOST: str = "0.0.0.0"
    PORT: int = 8000


settings = Settings()