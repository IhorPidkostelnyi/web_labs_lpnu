from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware 

app = FastAPI(
    title="Christmas Trees API",
    description="API for managing Christmas trees for Lab 5.",
    version="1.0.0"
)


origins = [
    "http://localhost",
    "http://localhost:5500",  
    "http://127.0.0.1",
    "http://127.0.0.1:5500", 
    "null", 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"], 
    allow_headers=["*"],
)


class TreeBase(BaseModel):
    manufacturer: str = Field(min_length=2)
    height: int = Field(gt=49) 
    price: float = Field(gt=0)
    material: str = Field(min_length=1)

class Tree(TreeBase):
    id: int


db_trees = [
    Tree(id=1, manufacturer='Yalynka UA', height=180, price=2500, material='PVC'),
    Tree(id=2, manufacturer='GreenWood', height=220, price=4200, material='Molded PE'),
    Tree(id=3, manufacturer='EcoTree', height=150, price=1800, material='PVC Film'),
    Tree(id=4, manufacturer='Forest Queen', height=250, price=5500, material='Molded PE'),
    Tree(id=5, manufacturer='Yalynka UA', height=200, price=3100, material='Mixed (PVC, PE)'),
    Tree(id=6, manufacturer='Christmas Joy', height=120, price=950, material='PVC')
]


current_max_id = max(tree.id for tree in db_trees)


@app.get("/trees/", response_model=List[Tree])
async def get_all_trees():
    return db_trees

@app.get("/trees/{tree_id}", response_model=Tree)
async def get_tree_by_id(tree_id: int):
    tree = next((tree for tree in db_trees if tree.id == tree_id), None)
    if tree is None:
        raise HTTPException(status_code=404, detail="Tree not found")
    return tree

@app.post("/trees/", response_model=Tree, status_code=status.HTTP_201_CREATED)
async def create_tree(tree: TreeBase):
    global current_max_id
    current_max_id += 1
    new_tree = Tree(
        id=current_max_id,
        **tree.dict() 
    )
    db_trees.append(new_tree)
    return new_tree

@app.put("/trees/{tree_id}", response_model=Tree)
async def update_tree(tree_id: int, tree_update: TreeBase):
    tree_index = next((index for index, tree in enumerate(db_trees) if tree.id == tree_id), None)
    
    if tree_index is None:
        raise HTTPException(status_code=404, detail="Tree not found")
    
    updated_tree = Tree(id=tree_id, **tree_update.dict())
    db_trees[tree_index] = updated_tree
    return updated_tree


@app.delete("/trees/{tree_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_tree(tree_id: int):
    tree = next((tree for tree in db_trees if tree.id == tree_id), None)
    
    if tree is None:
        raise HTTPException(status_code=404, detail="Tree not found")
    
    db_trees.remove(tree)
    return