# House Price Prediction Project
# A complete end-to-end machine learning project for beginners

# Step 1: Import necessary libraries
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
import matplotlib.pyplot as plt

# Step 2: Load the dataset
# Read the CSV file into a pandas DataFrame
df = pd.read_csv('House-Price-Prediction/data/housing.csv')

# Step 3: Data Exploration
print("=== Data Exploration ===")

# Show the first 5 rows of the dataset
print("\nFirst 5 rows:")
print(df.head())

# Show dataset information (data types, non-null counts)
print("\nDataset Info:")
print(df.info())

# Show summary statistics for numerical columns
print("\nSummary Statistics:")
print(df.describe())

# Check for missing values in each column
print("\nMissing Values:")
print(df.isnull().sum())

# Step 4: Data Preprocessing
print("\n=== Data Preprocessing ===")

# Handle categorical columns using one-hot encoding
# The categorical columns in our features are: mainroad, prefarea, airconditioning
df_encoded = pd.get_dummies(df, columns=['mainroad', 'prefarea', 'airconditioning'], drop_first=True)

# After encoding, the columns become: mainroad_yes, prefarea_yes, airconditioning_yes
# (drop_first=True removes the first category to avoid multicollinearity)

# Step 5: Feature Selection
print("\n=== Feature Selection ===")

# Define the features (independent variables) and target (dependent variable)
features = ['area', 'bedrooms', 'bathrooms', 'stories', 'parking', 'prefarea_yes', 'mainroad_yes', 'airconditioning_yes']
target = 'price'

# Select features and target from the encoded dataframe
X = df_encoded[features]
y = df[target]

print(f"Features: {features}")
print(f"Target: {target}")
print(f"Shape of X: {X.shape}")
print(f"Shape of y: {y.shape}")

# Step 6: Train-Test Split
print("\n=== Train-Test Split ===")

# Split the data into training (80%) and testing (20%) sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print(f"Training set size: {X_train.shape[0]} samples")
print(f"Testing set size: {X_test.shape[0]} samples")

# Step 7: Model Building
print("\n=== Model Building ===")

# Create a Linear Regression model
model = LinearRegression()

# Train the model on the training data
model.fit(X_train, y_train)

print("Model trained successfully!")

# Step 8: Model Evaluation
print("\n=== Model Evaluation ===")

# Make predictions on the test set
y_pred = model.predict(X_test)

# Calculate R² score (coefficient of determination)
r2 = r2_score(y_test, y_pred)
print(f"R² Score: {r2:.4f}")

# Print model coefficients and intercept
print(f"Coefficients: {model.coef_}")
print(f"Intercept: {model.intercept_:.2f}")

# Step 9: Visualization
print("\n=== Visualization ===")

# Create a scatter plot of area vs actual price
plt.figure(figsize=(10, 6))
plt.scatter(X_test['area'], y_test, color='blue', alpha=0.5, label='Actual Prices')

# To plot the regression line, we need to sort the test data by area
# and plot the predicted prices
test_data = X_test.copy()
test_data['actual_price'] = y_test
test_data['predicted_price'] = y_pred
test_data = test_data.sort_values('area')

plt.plot(test_data['area'], test_data['predicted_price'], color='red', linewidth=2, label='Regression Line')

plt.xlabel('Area (sq ft)')
plt.ylabel('Price')
plt.title('House Price Prediction: Area vs Price')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()

print("\n=== Project Complete ===")
print("The model has been trained and evaluated.")
print("The scatter plot shows the relationship between area and price,")
print("with the red line representing the model's predictions.")

# Suggestions for improvement
print("\n=== Suggestions to Improve the Model ===")
print("1. Try other regression algorithms like Random Forest or Gradient Boosting")
print("2. Perform feature engineering (e.g., create new features like price per sq ft)")
print("3. Handle outliers in the data")
print("4. Use cross-validation for more robust evaluation")
print("5. Scale the features using StandardScaler or MinMaxScaler")
print("6. Include more features if available (e.g., location, year built)")

print("\n=== Possible Next Steps ===")
print("1. Deploy the model as a web app using Flask or Streamlit")
print("2. Create a REST API for the model")
print("3. Add more advanced visualizations (correlation heatmap, feature importance)")
print("4. Experiment with hyperparameter tuning")
print("5. Try deep learning models like Neural Networks")
print("6. Create a comprehensive report or presentation")