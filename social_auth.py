import httpx
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from typing import Dict, Any

from .models import User
from .schemas import UserCreate

class GoogleOAuth2:
    def __init__(self, client_id: str, client_secret: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token_url = "https://oauth2.googleapis.com/token"
        self.user_info_url = "https://www.googleapis.com/oauth2/v2/userinfo"
    
    async def get_user_info(self, access_token: str) -> Dict[str, Any]:
        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    self.user_info_url,
                    headers={"Authorization": f"Bearer {access_token}"}
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid Google access token"
                )
    
    def get_or_create_user(self, db: Session, user_info: Dict[str, Any]) -> User:
        email = user_info.get("email")
        if not email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email not provided by Google"
            )
        
        # Check if user exists
        user = db.query(User).filter(User.email == email).first()
        
        if user:
            # Update user info if needed
            if not user.provider_id:
                user.provider_id = user_info.get("id")
                user.provider = "google"
                user.avatar_url = user_info.get("picture")
                user.full_name = user_info.get("name")
                db.commit()
                db.refresh(user)
            return user
        
        # Create new user
        username = email.split("@")[0]
        # Ensure username is unique
        original_username = username
        counter = 1
        while db.query(User).filter(User.username == username).first():
            username = f"{original_username}{counter}"
            counter += 1
        
        user = User(
            email=email,
            username=username,
            full_name=user_info.get("name"),
            avatar_url=user_info.get("picture"),
            provider="google",
            provider_id=user_info.get("id"),
            is_verified=True,  # Google verified emails
            hashed_password=None
        )
        
        db.add(user)
        db.commit()
        db.refresh(user)
        
        return user

class GitHubOAuth2:
    def __init__(self, client_id: str, client_secret: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self.user_info_url = "https://api.github.com/user"
    
    async def get_user_info(self, access_token: str) -> Dict[str, Any]:
        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    self.user_info_url,
                    headers={"Authorization": f"Bearer {access_token}"}
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid GitHub access token"
                )
    
    def get_or_create_user(self, db: Session, user_info: Dict[str, Any]) -> User:
        email = user_info.get("email")
        if not email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email not provided by GitHub"
            )
        
        # Check if user exists
        user = db.query(User).filter(User.email == email).first()
        
        if user:
            # Update user info if needed
            if not user.provider_id:
                user.provider_id = str(user_info.get("id"))
                user.provider = "github"
                user.avatar_url = user_info.get("avatar_url")
                user.full_name = user_info.get("name") or user_info.get("login")
                db.commit()
                db.refresh(user)
            return user
        
        # Create new user
        username = user_info.get("login", email.split("@")[0])
        # Ensure username is unique
        original_username = username
        counter = 1
        while db.query(User).filter(User.username == username).first():
            username = f"{original_username}{counter}"
            counter += 1
        
        user = User(
            email=email,
            username=username,
            full_name=user_info.get("name") or user_info.get("login"),
            avatar_url=user_info.get("avatar_url"),
            provider="github",
            provider_id=str(user_info.get("id")),
            is_verified=True,  # GitHub verified emails
            hashed_password=None
        )
        
        db.add(user)
        db.commit()
        db.refresh(user)
        
        return user
