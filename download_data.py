import kagglehub
import shutil
import os

# 1. Download the latest version of PlantVillage
print("📡 Connecting to Kaggle to fetch PlantVillage dataset...")
path = kagglehub.dataset_download("emmarex/plantdisease")

print(f"✅ Downloaded to: {path}")

# 2. Define our local destination (the folder we made earlier)
destination = os.path.join("data", "raw", "plantvillage")

# 3. Move the data into our project
if not os.path.exists(destination):
    print(f"🚚 Moving data to {destination}...")
    shutil.copytree(path, destination)
    print("✨ Data is now in your project folder!")
else:
    print("📂 Data already exists in data/raw/plantvillage.")