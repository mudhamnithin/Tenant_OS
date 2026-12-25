from app.database.connection import Base

# Register database models
from app.models.organization import Organization
from app.models.user import User
from app.models.refresh_token import RefreshToken