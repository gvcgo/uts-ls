export * from "./ModelParameters"

import * as Foundation from 'Foundation';
import * as TabularData from 'TabularData';
import * as CreateML from 'CreateML';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * A classifier that predicts a discrete target value as a function of data
 
features.
 */
export class MLLogisticRegressionClassifier{
    /**
     * The underlying Core ML model stored in memory.
     */
    model: CoreML.MLModel
    /**
     * The name of the column you selected at initialization to define which
 
categories the classifier predicts.
     */
    targetColumn: Swift.String
    /**
     * The names of the columns you selected at initialization to train the
 
classifier.
     */
    featureColumns: Swift.String[]
    /**
     * The underlying parameters used when training the model.
     */
    modelParameters: CreateML.MLLogisticRegressionClassifier.ModelParameters
    /**
     * Measurements of the classifier’s performance on the training data set.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the classifier’s performance on the validation data set.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates a logistic regression classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters);
    /**
     * Creates a logistic regression classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters);
    /**
     * Creates a logistic regression classifier.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Trains a logistic regression classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Trains a logistic regression classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLLogisticRegressionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Restores an existing training session.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Resumes a training session from the last checkpoint if available.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLLogisticRegressionClassifier>): CreateML.MLJob<CreateML.MLLogisticRegressionClassifier>;
    /**
     * Predicts a column of labels for the given testing data.
     * @paramLabel from
     */
    predictions(from: TabularData.DataFrame): TabularData.AnyColumn;
    /**
     * Predicts a column of labels for the given testing data.
     * @paramLabel from
     */
    predictions(from: CreateML.MLDataTable): CreateML.MLUntypedColumn;
    /**
     * Computes the metrics for the given testing data.
     * @paramLabel on
     */
    evaluation(on: TabularData.DataFrame): CreateML.MLClassifierMetrics;
    /**
     * Computes the metrics for the given testing data.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLDataTable): CreateML.MLClassifierMetrics;
    /**
     * Exports a Core ML model file for use in your app.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports a Core ML model file for use in your app.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * A text representation of the logistic regression classifier.
     */
    description: Swift.String
    /**
     * A text representation of the logistic regression classifier that’s
 
suitable for output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the logistic regression classifier shown in a
 
playground.
     */
    playgroundDescription: any
}