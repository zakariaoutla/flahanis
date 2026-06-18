import pandas as pd
import os

SOLUTIONS_PATH = "solutions.csv"
solutions_dict = {}

def load_solutions():
    global solutions_dict
    if not solutions_dict:
        if os.path.exists(SOLUTIONS_PATH):
            print(f"[Solutions] Loading solutions from {SOLUTIONS_PATH}...")
            df = pd.read_csv(SOLUTIONS_PATH)
            solutions_dict = df.set_index('disease_class').to_dict(orient='index')
            print(f"[Solutions] Loaded {len(solutions_dict)} solutions.")
        else:
            print(f"[Solutions] Warning: {SOLUTIONS_PATH} not found!")
    return solutions_dict

def get_solution(class_name: str):
    sols = load_solutions()
    
    if class_name in sols:
        return sols[class_name]
    
    return {
        "status": "❓ Unknown",
        "solution": "No specific solution found for this class in the database.",
        "severity": "unknown"
    }

def get_all_diseases():
    sols = load_solutions()
    return [{"disease_class": k, **v} for k, v in sols.items()]
