"""Prints the value of the stock."""
import json
from pathlib import Path

products = json.loads(Path("data/products.json").read_text(encoding="utf-8"))
value = sum(product["price"] * product["stock"] for product in products)
print(f"Stock: {value / 100:.2f} EUR")
