from pydantic import BaseModel, field_validator

class TaskCreate(BaseModel):
    title: str
    description: str | None = None
    project_id: int
    user_id: int

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str):
        if len(value.strip()) < 3:
            raise ValueError("Title must be at least 3 characters long")
        return value

    @field_validator("project_id", "user_id")
    @classmethod
    def validate_ids(cls, value: int):
        if value <= 0:
            raise ValueError("ID must be greater than 0")
        return value


class TaskUpdate(BaseModel):
    title: str
    description: str | None = None
    status: str
    project_id: int
    user_id: int

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str):
        if len(value.strip()) < 3:
            raise ValueError("Title must be at least 3 characters long")
        return value

    @field_validator("project_id", "user_id")
    @classmethod
    def validate_ids(cls, value: int):
        if value <= 0:
            raise ValueError("ID must be greater than 0")
        return value


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str | None
    status: str
    project_id: int
    user_id: int

    class Config:
        from_attributes = True