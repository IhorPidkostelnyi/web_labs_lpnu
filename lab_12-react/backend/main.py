from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
from pydantic import BaseModel

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Tree(BaseModel):
    id: int
    manufacturer: str
    description: str
    price: float
    image: str

trees_db = [
  {
    "id": 1,
    "manufacturer": 'Ялинка "Казкова"',
    "description": 'Гарна ялинка',
    "price": 2415,
    "image": 'https://plus.unsplash.com/premium_photo-1661730318931-d20aeafdfae0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'
  },
  {
    "id": 2,
    "manufacturer": 'Ялинка "Преміум Лита"',
    "description": 'Гарна преміум ялинка',
    "price": 1999,
    "image": 'https://images.unsplash.com/photo-1607882602950-622c80fff04d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'
  },
  {
    "id": 3,
    "manufacturer": 'Ялинка "Середня"',
    "description": 'Ялинка середнього розміру і гарна',
    "price": 3100,
    "image": 'https://plus.unsplash.com/premium_photo-1661501424237-91d1de3b2c47?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'
  },
  {
    "id": 4,
    "manufacturer": 'Ялинка "Преміум Лита"',
    "description": 'Гарна преміум ялинка',
    "price": 2850,
    "image": 'https://images.unsplash.com/photo-1572369404364-d504ea9e9f6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNocmlzdG1hcyUyMHRyZWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
  },
  {
    "id": 5,
    "manufacturer": 'Ялинка "Компактна"',
    "description": 'Маленька і компактна ялинка для дому.',
    "price": 2415,
    "image": 'https://images.unsplash.com/photo-1514005173189-a98243197dd6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGNocmlzdG1hcyUyMHRyZWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
  },
  {
    "id": 6,
    "manufacturer": 'Сосна "Смарагдова"',
    "description": 'Гарна сосна смарагдового кольору.',
    "price": 1999,
    "image": 'https://images.unsplash.com/photo-1606916928892-3e15e20c5c0c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fGNocmlzdG1hcyUyMHRyZWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
  },
  {
    "id": 7,
    "manufacturer": 'Ялинка "З шишками"',
    "description": 'Шишок майже немає, але ялинка гарна.',
    "price": 3100,
    "image": 'https://images.unsplash.com/photo-1607034125650-8f7443cf7833?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGNocmlzdG1hcyUyMHRyZWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
  },
  {
    "id": 8,
    "manufacturer": 'Ялинка "З шишками"',
    "description": 'Шишок майже немає, але ялинка гарна.',
    "price": 2850,
    "image": 'https://images.unsplash.com/photo-1607670783743-4132d134b122?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTAyfHxjaHJpc3RtYXMlMjB0cmVlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600'
  }
]

@app.get("/items", response_model=List[Tree])
def get_items(
    search: Optional[str] = None, 
    price_filter: Optional[str] = None
):
    result = trees_db

    if search:
        result = [t for t in result if search.lower() in t["manufacturer"].lower()]
    
    if price_filter == "cheap":
        result = [t for t in result if t["price"] < 2500]
    elif price_filter == "expensive":
        result = [t for t in result if t["price"] >= 2500]

    return result

@app.get("/items/{item_id}", response_model=Tree)
def get_item(item_id: int):
    item = next((t for t in trees_db if t["id"] == item_id), None)
    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
    