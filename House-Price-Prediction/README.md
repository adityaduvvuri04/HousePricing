# House Price Prediction using Machine Learning

## 📋 Project Overview

This project demonstrates a complete end-to-end machine learning workflow for predicting house prices using linear regression. The project covers data analysis, feature engineering, model building, evaluation, and visualization.

## 🎯 Problem Statement

The goal is to build a predictive model that can accurately estimate house prices based on various features such as area, number of bedrooms, bathrooms, stories, parking spaces, and location preferences.

## 📊 Dataset

The dataset contains information about houses in a specific area, including:
- **price**: House price (target variable)
- **area**: Area of the house in square feet
- **bedrooms**: Number of bedrooms
- **bathrooms**: Number of bathrooms
- **stories**: Number of stories
- **parking**: Number of parking spaces
- **mainroad**: Whether connected to main road (yes/no)
- **prefarea**: Whether in preferred area (yes/no)
- **airconditioning**: Whether has air conditioning (yes/no)

## 🛠️ Technologies Used

- **Python**: Programming language
- **Pandas**: Data manipulation and analysis
- **NumPy**: Numerical computing
- **Scikit-learn**: Machine learning algorithms
- **Matplotlib**: Data visualization
- **Jupyter Notebook**: Interactive development environment
- **Power BI**: Dashboard creation

## 📈 Methodology

### 1. Data Exploration
- Loaded and examined the dataset
- Checked for missing values and data types
- Generated summary statistics

### 2. Data Preprocessing
- Handled categorical variables using one-hot encoding
- Selected relevant features for modeling

### 3. Feature Engineering
- Converted categorical features to numerical using `pd.get_dummies()`
- Selected optimal feature set: area, bedrooms, bathrooms, stories, parking, prefarea, mainroad, airconditioning

### 4. Model Building
- Split data into training (80%) and testing (20%) sets
- Trained Linear Regression model
- Iteratively improved model by adding features

### 5. Model Evaluation
- Achieved R² score of **0.65**
- Evaluated model performance on test data
- Analyzed coefficients and intercept

### 6. Visualization
- Created scatter plots to visualize relationships
- Plotted regression line showing model predictions

## 📊 Results

- **Initial Model (area only)**: R² = 0.29
- **After adding bedrooms, bathrooms, parking, stories**: R² = 0.49
- **After adding prefarea**: R² = 0.60
- **Final Model (all features)**: R² = 0.65

The model shows significant improvement with feature engineering, demonstrating the importance of including relevant predictors.

## 🚀 How to Run the Project

### Prerequisites
- Python 3.7+
- Required libraries: pandas, numpy, scikit-learn, matplotlib

### Installation
```bash
pip install pandas numpy scikit-learn matplotlib
```

### Running the Notebook
1. Open `notebook/model.ipynb` in Jupyter Notebook or VS Code
2. Run all cells in order
3. View results and visualizations

### Project Structure
```
House-Price-Prediction/
│
├── data/
│   └── housing.csv
│
├── notebook/
│   └── model.ipynb
│
├── dashboard/
│   └── powerbi.pbix
│
└── README.md
```

## 📈 Key Insights

1. **Area** has the strongest positive correlation with price
2. **Air conditioning** and **preferred area** significantly impact house prices
3. **Number of bedrooms** and **bathrooms** are important predictors
4. The model explains 65% of the variance in house prices

## 🔮 Future Improvements

- Try advanced algorithms (Random Forest, Gradient Boosting)
- Perform cross-validation for robust evaluation
- Add more features (age of house, distance to amenities)
- Implement hyperparameter tuning
- Deploy model as a web application

## 📊 Dashboard

A Power BI dashboard has been created to visualize:
- Price distributions
- Feature correlations
- Model predictions vs actual values
- Interactive filters for exploration

## 🤝 Contributing

Feel free to fork this repository and contribute improvements!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Contact

If you have any questions or suggestions, please feel free to reach out!

---

**Note**: This project was built as part of a data science learning journey, demonstrating practical application of machine learning concepts.