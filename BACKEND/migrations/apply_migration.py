import sys
from pathlib import Path
from dotenv import load_dotenv

project_root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(project_root))

if len(sys.argv) < 2:
    print("Usage: python apply_migration.py <sql-file>")
    sys.exit(1)

sql_file = Path(sys.argv[1])
if not sql_file.exists():
    print(f"SQL file not found: {sql_file}")
    sys.exit(1)

load_dotenv(dotenv_path=project_root / ".env")

from app.db.database import engine

sql = sql_file.read_text()

with engine.connect() as conn:
    trans = conn.begin()
    try:
        conn.exec_driver_sql(sql)
        trans.commit()
        print(f"Applied migration: {sql_file}")
    except Exception:
        trans.rollback()
        raise
