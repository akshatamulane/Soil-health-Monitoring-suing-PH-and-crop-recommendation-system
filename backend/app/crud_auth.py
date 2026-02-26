from sqlalchemy.orm import Session
from app.models import User
from app.core.security import get_password_hash, verify_password


def get_user_by_email(db: Session, email: str):
    """Fetch a user using their email address."""
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, email: str, password: str, name: str = None):
    """Create a new user with hashed password."""
    hashed_password = get_password_hash(password)

    user = User(
        email=email,
        hashed_password=hashed_password,
        name=name
    )

    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str):
    """Verify email + password and return the user instance."""
    user = get_user_by_email(db, email)
    if not user:
        return None

    if not verify_password(password, user.hashed_password):
        return None

    return user

