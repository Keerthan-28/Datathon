from sqlalchemy.orm import Session
from models import Transaction  # your ORM model

def get_transactions_for_user(user_id: str, db: Session):
    return db.query(Transaction).filter(Transaction.user_id == user_id).all()
