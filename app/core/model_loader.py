import os
os.environ["KERAS_BACKEND"] = "torch"

import keras
from PIL import Image
import numpy as np
import io

# Exact class names matching the model's output neurons
CLASS_NAMES = [
    'Pepper__bell___Bacterial_spot',
    'Pepper__bell___healthy',
    'Tomato_Early_blight',
    'Tomato_Late_blight',
    'Tomato_healthy'
]

MODEL_PATH = "mvp_best_final.h5"
model = None

def load_model():
    global model
    if model is None:
        if os.path.exists(MODEL_PATH):
            print(f"[Model Loader] Loading model from {MODEL_PATH} using Keras/Torch...")
            model = keras.models.load_model(MODEL_PATH)
            print("[Model Loader] Model loaded successfully!")
        else:
            print(f"[Model Loader] Error: Model file {MODEL_PATH} not found!")
    return model

def predict(image_bytes: bytes):
    # Load and preprocess image
    img = Image.open(io.BytesIO(image_bytes))
    img = img.convert("RGB")
    img = img.resize((224, 224))
    
    # Convert to array and normalize
    img_array = np.array(img).astype("float32") / 255.0
    img_array = np.expand_dims(img_array, axis=0) # Add batch dimension
    
    # Predict
    model = load_model()
    if model is None:
        raise Exception("Model could not be loaded.")
        
    predictions = model.predict(img_array)[0]
    
    # Get top result
    class_idx = np.argmax(predictions)
    class_name = CLASS_NAMES[class_idx]
    confidence = float(predictions[class_idx])
    
    # All predictions for transparency
    all_preds = []
    for i, prob in enumerate(predictions):
        all_preds.append({
            "class_name": CLASS_NAMES[i],
            "probability": float(prob)
        })
    
    return class_name, confidence, all_preds

