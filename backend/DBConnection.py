import os
import pymysql
from elasticsearch import Elasticsearch

def get_connection():
    return pymysql.connect(
        host=os.getenv("DB_HOST", "127.0.0.1"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
        connect_timeout=5
    )

def get_elasticsearch():
    return Elasticsearch(
        os.getenv("ES_HOST", "http://127.0.0.1:9200"),
        request_timeout=10
    )