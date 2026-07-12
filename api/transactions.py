import json


def get_transactions():
    """
    Return all transactions.
    """

    with open("data/transactions.json", "r", encoding="utf-8") as file:
        transactions = json.load(file)

    return transactions


def get_transaction_by_id(transaction_id):
    """
    Return one transaction by transactionId.
    """

    with open("data/transactions.json", "r", encoding="utf-8") as file:
        transactions = json.load(file)

    for transaction in transactions:

        if transaction["transactionId"] == transaction_id:
            return transaction

    return None


def get_user_transactions(user_id):
    """
    Return all transactions for one user.
    """

    with open("data/transactions.json", "r", encoding="utf-8") as file:
        transactions = json.load(file)

    user_transactions = []

    for transaction in transactions:

        if transaction["userId"] == user_id:
            user_transactions.append(transaction)

    return user_transactions