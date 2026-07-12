import json
from flask import jsonify, request
from api.validation import validate_transaction




@app.route("/api/transactions")
def transactions():

    with open("data/transactions.json", "r", encoding="utf-8") as file:
        transactions = json.load(file)

    return jsonify(transactions)


@app.route("/api/stats")
def stats():

    with open("data/transactions.json", "r", encoding="utf-8") as file:
        transactions = json.load(file)

    with open("data/users.json", "r", encoding="utf-8") as file:
        users = json.load(file)

    total_transactions = len(transactions)
    total_users = len(users)

    suspicious_transactions = 0

    safe_transactions = total_transactions - suspicious_transactions

    return jsonify({
        "totalTransactions": total_transactions,
        "totalUsers": total_users,
        "suspiciousTransactions": suspicious_transactions,
        "safeTransactions": safe_transactions
    })


@app.route("/api/analyze", methods=["POST"])
def analyze():

     data = request.get_json()

     valid, error = validate_transaction(data)
     if not valid:
        return jsonify({
            "success": False,
            "message": error
        }), 400

     return jsonify({
        "riskScore": 91,
        "riskLevel": "High",
        "reasons": [
            "High Amount",
            "New Merchant"
        ],
        "recommendation": "Please verify this transaction."
    })

