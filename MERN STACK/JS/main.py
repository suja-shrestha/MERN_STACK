
import json
import psycopg2

# EXTRACT
with open("sales.json", "r") as file:
    sales = json.load(file)

print("Original records:", len(sales))


# TRANSFORM
cleaned_data = []
order_ids = []

for sale in sales:

    # Remove duplicate orders
    order_id = int(sale["order_id"])

    if order_id in order_ids:
        continue

    order_ids.append(order_id)

    # Clean customer name
    customer = sale.get("customer") or sale.get("customer_name") or "Unknown"

    if isinstance(customer, dict):
        customer = customer["name"]

    customer = str(customer).strip().title()

    # Clean city
    city = sale.get("city") or sale.get("location") or "Unknown"

    if isinstance(sale.get("customer"), dict):
        city = sale["customer"].get("city", city)

    city = str(city).strip().title()

    if city.lower() == "ktm":
        city = "Kathmandu"

    # Clean product
    product = sale.get("product", "Unknown")

    if isinstance(product, dict):
        product = product["name"]

    product = str(product).strip().title()

    # Clean quantity
    quantity = sale.get("quantity", sale.get("qty"))

    try:
        quantity = int(quantity)
        if quantity <= 0:
            quantity = None
    except:
        quantity = None

    # Clean price
    price = sale.get("price")

    if price is None and isinstance(sale.get("product"), dict):
        price = sale["product"].get("price")

    try:
        price = str(price).replace("Rs.", "").replace(",", "").strip()
        price = float(price)
        if price <= 0:
            price = None
    except:
        price = None

    # Calculate total
    if quantity is not None and price is not None:
        total = quantity * price
    else:
        total = None

    # Store cleaned data
    cleaned_data.append({
        "order_id": order_id,
        "customer": customer,
        "city": city,
        "product": product,
        "quantity": quantity,
        "price": price,
        "total_amount": total
    })


# LOAD INTO JSON
with open("data.json", "w") as file:
    json.dump(cleaned_data, file, indent=4)


# LOAD INTO POSTGRESQL
connection = psycopg2.connect(
    host="localhost",
    database="sales_db",
    user="postgres",
    password="Sujalshrestha12##"
)

cursor = connection.cursor()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS sales_cleaned (
        order_id INTEGER PRIMARY KEY,
        customer VARCHAR(100),
        city VARCHAR(100),
        product VARCHAR(100),
        quantity INTEGER,
        price FLOAT,
        total_amount FLOAT
    )
""")

cursor.execute("TRUNCATE TABLE sales_cleaned")

for sale in cleaned_data:
    cursor.execute("""
        INSERT INTO sales_cleaned
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """, (
        sale["order_id"],
        sale["customer"],
        sale["city"],
        sale["product"],
        sale["quantity"],
        sale["price"],
        sale["total_amount"]
    ))

connection.commit()

cursor.close()
connection.close()

print("ETL completed successfully!")
print("Cleaned records:", len(cleaned_data))
