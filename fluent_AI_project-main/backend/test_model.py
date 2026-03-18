import os
import joblib
import dill

# Test model loading
print("Testing model loading...")

model_path_dill = "model/speech_model.dill"
model_path_pkl = "model/speech_model.pkl"

print(f"Checking {model_path_dill}: {os.path.exists(model_path_dill)}")
print(f"Checking {model_path_pkl}: {os.path.exists(model_path_pkl)}")

if os.path.exists(model_path_dill):
    try:
        with open(model_path_dill, "rb") as f:
            model = dill.load(f)
        print(f"✓ Dill model loaded successfully: {type(model)}")
        print(f"Model attributes: {dir(model)}")
        if hasattr(model, 'models'):
            print(f"Model.models keys: {model.models.keys() if hasattr(model.models, 'keys') else 'Not a dict'}")
    except Exception as e:
        print(f"✗ Dill model loading failed: {e}")

if os.path.exists(model_path_pkl):
    try:
        model = joblib.load(model_path_pkl)
        print(f"✓ Joblib model loaded successfully: {type(model)}")
        print(f"Model attributes: {dir(model)}")
        if hasattr(model, 'models'):
            print(f"Model.models keys: {model.models.keys() if hasattr(model.models, 'keys') else 'Not a dict'}")
    except Exception as e:
        print(f"✗ Joblib model loading failed: {e}")