from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.models import Order, OrderItem, Product
from app.schemas import Order as OrderSchema, OrderCreate
from app.database import get_db

router = APIRouter()

@router.get("/", response_model=list[OrderSchema])
def list_orders(db: Session = Depends(get_db)):
    return db.query(Order).all()

@router.get("/{order_id}", response_model=OrderSchema)
def get_order(order_id: int, db: Session = Depends(get_db)):
    return db.query(Order).filter(Order.id == order_id).first()

@router.post("/", response_model=OrderSchema)
def create_order(order: OrderCreate, user_id: int, db: Session = Depends(get_db)):
    total_price = 0
    order_items = []
    
    for item in order.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            total_price += product.price * item.quantity
            order_items.append({
                "product_id": item.product_id,
                "quantity": item.quantity,
                "price": product.price
            })
    
    db_order = Order(user_id=user_id, total_price=total_price)
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    for item in order_items:
        db_item = OrderItem(**item, order_id=db_order.id)
        db.add(db_item)
    db.commit()
    
    return db_order

@router.put("/{order_id}")
def update_order_status(order_id: int, status: str, db: Session = Depends(get_db)):
    db_order = db.query(Order).filter(Order.id == order_id).first()
    db_order.status = status
    db.commit()
    db.refresh(db_order)
    return db_order
