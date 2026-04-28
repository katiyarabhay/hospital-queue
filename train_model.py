import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
import matplotlib.pyplot as plt
import seaborn as sns
from fairlearn.postprocessing import ThresholdOptimizer
from fairlearn.metrics import demographic_parity_difference, equalized_odds_difference

def main():
    print("====================================")
    print("1. Loading PIMA Dataset...")
    print("====================================")
    url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"
    columns = ['Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI', 'DiabetesPedigreeFunction', 'Age', 'Outcome']
    df = pd.read_csv(url, header=None, names=columns)

    print("\nHandling missing values (0s in physiological columns)...")
    cols_with_missing = ['Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI']
    df[cols_with_missing] = df[cols_with_missing].replace(0, np.nan)

    # Impute missing values with median
    for col in cols_with_missing:
        df[col] = df[col].fillna(df[col].median())

    print("\nSimulating 'Gender' column to allow for Fairness Auditing pipeline...")
    np.random.seed(42)  # For reproducibility
    df['Gender'] = np.random.choice(['Male', 'Female'], size=len(df), p=[0.48, 0.52])
    # Encode Gender (Female = 0, Male = 1)
    df['Gender_encoded'] = df['Gender'].map({'Female': 0, 'Male': 1})

    print("\nSplitting data into Train and Test sets...")
    A = df['Gender_encoded']
    X = df.drop(columns=['Outcome', 'Gender', 'Gender_encoded'])
    y = df['Outcome']

    X_train, X_test, y_train, y_test, A_train, A_test = train_test_split(
        X, y, A, 
        test_size=0.2, 
        random_state=42, 
        stratify=y
    )
    
    print(f"Training set size: {X_train.shape[0]}")
    print(f"Test set size: {X_test.shape[0]}")

    print("\n====================================")
    print("2. Training Logistic Regression")
    print("====================================")
    log_reg = LogisticRegression(max_iter=1000, random_state=42)
    log_reg.fit(X_train, y_train)
    y_pred_log = log_reg.predict(X_test)

    acc_log = accuracy_score(y_test, y_pred_log)
    print(f"Logistic Regression Accuracy: {acc_log:.4f}")
    print("Classification Report:\n", classification_report(y_test, y_pred_log))
    cm_log = confusion_matrix(y_test, y_pred_log)

    print("\n====================================")
    print("3. Applying Fairlearn ThresholdOptimizer (Mitigated)")
    print("====================================")
    # Use prefit=True since log_reg is already fitted
    optimizer = ThresholdOptimizer(
        estimator=log_reg,
        constraints="equalized_odds",
        predict_method='predict_proba',
        prefit=True
    )
    optimizer.fit(X_train, y_train, sensitive_features=A_train)
    y_pred_mitigated = optimizer.predict(X_test, sensitive_features=A_test)

    acc_mitigated = accuracy_score(y_test, y_pred_mitigated)
    print(f"Mitigated Model Accuracy: {acc_mitigated:.4f}")
    print("Classification Report:\n", classification_report(y_test, y_pred_mitigated))
    cm_mitigated = confusion_matrix(y_test, y_pred_mitigated)

    print("\n====================================")
    print("4. Plotting Confusion Matrices (Unmitigated vs Mitigated)")
    print("====================================")
    fig, ax = plt.subplots(1, 2, figsize=(14, 5))

    sns.heatmap(cm_log, annot=True, fmt='d', cmap='Blues', ax=ax[0])
    ax[0].set_title('Unmitigated LogReg')
    ax[0].set_xlabel('Predicted Label')
    ax[0].set_ylabel('True Label')
    ax[0].set_xticklabels(['No Diabetes (0)', 'Diabetes (1)'])
    ax[0].set_yticklabels(['No Diabetes (0)', 'Diabetes (1)'])

    sns.heatmap(cm_mitigated, annot=True, fmt='d', cmap='Greens', ax=ax[1])
    ax[1].set_title('Mitigated LogReg (ThresholdOptimizer)')
    ax[1].set_xlabel('Predicted Label')
    ax[1].set_ylabel('True Label')
    ax[1].set_xticklabels(['No Diabetes (0)', 'Diabetes (1)'])
    ax[1].set_yticklabels(['No Diabetes (0)', 'Diabetes (1)'])

    plt.tight_layout()
    plot_path = "confusion_matrices.png"
    plt.savefig(plot_path)
    print(f"Saved confusion matrices plot to {plot_path}")
    plt.close()

    print("\n====================================")
    print("5. Fairness and Bias Auditing Comparison")
    print("====================================")
    print("\n[Unmitigated Logistic Regression]")
    audit_fairness(y_test, y_pred_log, A_test)

    print("\n[Mitigated Logistic Regression (ThresholdOptimizer)]")
    audit_fairness(y_test, y_pred_mitigated, A_test)

def audit_fairness(y_true, y_pred, sensitive_attr):
    # sensitive_attr: 0 for Female, 1 for Male
    
    # Create a dataframe for easier grouping
    df_audit = pd.DataFrame({
        'y_true': y_true.values,
        'y_pred': y_pred,
        'gender': sensitive_attr.values
    })
    
    # ---------------------------------------------
    # Metric 1: Demographic Parity Difference
    # ---------------------------------------------
    # Rate of positive predictions across groups
    dp_female = df_audit[df_audit['gender'] == 0]['y_pred'].mean()
    dp_male = df_audit[df_audit['gender'] == 1]['y_pred'].mean()
    
    dp_diff = abs(dp_male - dp_female)
    
    # ---------------------------------------------
    # Metric 2: Equal Opportunity Difference
    # ---------------------------------------------
    # True Positive Rate (TPR) across groups. TPR = TP / (TP + FN)
    female_positives = df_audit[(df_audit['gender'] == 0) & (df_audit['y_true'] == 1)]
    tpr_female = female_positives['y_pred'].mean() if len(female_positives) > 0 else 0
    
    male_positives = df_audit[(df_audit['gender'] == 1) & (df_audit['y_true'] == 1)]
    tpr_male = male_positives['y_pred'].mean() if len(male_positives) > 0 else 0
    
    eo_diff = abs(tpr_male - tpr_female)
    
    print("\n--- Fairness Metrics Report ---")
    print(f"Demographic Parity:")
    print(f"  Female Positive Prediction Rate: {dp_female:.2%}")
    print(f"  Male Positive Prediction Rate  : {dp_male:.2%}")
    print(f"  -> Demographic Parity Difference: {dp_diff:.4f} (Ideal is 0.000)")
    
    print(f"\nEqual Opportunity:")
    print(f"  Female True Positive Rate (TPR): {tpr_female:.2%}")
    print(f"  Male True Positive Rate (TPR)  : {tpr_male:.2%}")
    print(f"  -> Equal Opportunity Difference : {eo_diff:.4f} (Ideal is 0.000)")
    
    if eo_diff < 0.10:
        print("\n[SUCCESS] The model appears to satisfy Equal Opportunity constraints (<10% difference).")
    else:
        print("\n[WARNING] The model violates Equal Opportunity constraints. Re-weighting or bias mitigation required.")

if __name__ == "__main__":
    main()
