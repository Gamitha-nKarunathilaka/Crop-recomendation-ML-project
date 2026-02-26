import joblib
import pandas as pd
from flask import Flask, request, jsonify
import warnings
from flask_cors import CORS

# Suppress warnings
warnings.filterwarnings('ignore')

# Initialize the Flask application
app = Flask(__name__)
CORS(app)

# --- Load Model Artifacts ---
# We load these once when the app starts to be efficient.

try:
    # Load the trained model
    model = joblib.load('./component/best_growth_model.joblib')
    print("Model loaded successfully.")
    
    # Load the preprocessor
    preprocessor = joblib.load('./component/preprocessor.joblib')
    print("Preprocessor loaded successfully.")
    
    # Load the feature names
    feature_names = joblib.load('./component/feature_names.joblib')
    print(f"Feature names loaded successfully: {feature_names}")

except FileNotFoundError:
    print("Error: Model or preprocessor files not found.")
    print("Make sure these files are in the same directory as app.py:")
    print(" - 'best_growth_model.joblib'")
    print(" - 'preprocessor.joblib'")
    print(" - 'feature_names.joblib'")
    model = None
    preprocessor = None
    feature_names = None
except Exception as e:
    print(f"An error occurred during loading: {e}")
    model = None
    preprocessor = None
    feature_names = None

# --- Define the Prediction Endpoint ---
@app.route('/predict', methods=['POST'])
def predict():
    """
    Endpoint to predict plant growth status.
    Expects a JSON payload with all required features.
    """
    # Ensure all components were loaded correctly
    if not all([model, preprocessor, feature_names]):
        return jsonify({
            "error": "Server is not ready. Model artifacts missing."
        }), 500

    # Get the JSON data from the POST request
    try:
        input_data = request.get_json()
        if input_data is None:
            return jsonify({"error": "No JSON data received."}), 400
    except Exception as e:
        return jsonify({"error": f"Error parsing JSON: {e}"}), 400

    try:
        # --- Data Validation and Formatting ---
        # Check if all required features are in the input data
        missing_features = [f for f in feature_names if f not in input_data]
        if missing_features:
            return jsonify({
                "error": "Missing features in input data",
                "missing": missing_features
            }), 400

        # Convert the input dictionary to a pandas DataFrame
        # We use 'feature_names' to ensure the columns are in the
        # exact order the preprocessor was trained on.
        input_df = pd.DataFrame([input_data], columns=feature_names)

        # --- Prediction Pipeline ---
        # 1. Apply the loaded preprocessor
        input_processed = preprocessor.transform(input_df)
        
        # 2. Make the prediction
        prediction_raw = model.predict(input_processed)
        
        # 3. Get the predicted probability
        try:
            prediction_proba = model.predict_proba(input_processed)
            confidence = float(prediction_proba[0][int(prediction_raw[0])])
        except AttributeError:
            confidence = None # Model doesn't support predict_proba

        # --- Format the Response ---
        # Convert NumPy types to native Python types
        prediction_value = int(prediction_raw[0])
        prediction_label = "Good Growth" if prediction_value == 1 else "Poor Growth"

        response = {
            "prediction": prediction_label,
            "prediction_value": prediction_value,
            "confidence": f"{confidence:.4f}" if confidence is not None else "N/A",
            "received_data": input_data
        }
        
        return jsonify(response)

    except Exception as e:
        return jsonify({
            "error": "An error occurred during prediction",
            "details": str(e)
        }), 500

# --- Health Check Endpoint ---
@app.route('/', methods=['GET'])
def health_check():
    """A simple endpoint to check if the server is running."""
    return "Plant Growth Prediction API is running!"

# --- Run the Application ---
if __name__ == '__main__':
    # host='0.0.0.0' makes the server accessible on your local network
    # debug=True will automatically restart the server when you save changes
    app.run(debug=True, host='0.0.0.0', port=5000)