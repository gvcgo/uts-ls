export * from "./ModelParameters"

import * as Foundation from 'Foundation';
import * as TabularData from 'TabularData';
import * as CreateML from 'CreateML';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * A classifier based on a collection of decision trees trained on subsets of
 
the data.
 */
export class MLRandomForestClassifier{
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
    modelParameters: CreateML.MLRandomForestClassifier.ModelParameters
    /**
     * Measurements of the classifier’s performance on the training data set.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the classifier’s performance on the validation data set.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates a random forest classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters);
    /**
     * Creates a random forest classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters);
    /**
     * Creates a random forest classifier.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Trains a random forest classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLRandomForestClassifier>;
    /**
     * Trains a random forest classifier.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLRandomForestClassifier>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestClassifier>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestClassifier>;
    /**
     * Restores an existing training session.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestClassifier>;
    /**
     * Resumes a training session from the last checkpoint if available.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLRandomForestClassifier>): CreateML.MLJob<CreateML.MLRandomForestClassifier>;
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
     * A text representation of the random forest classifier.
     */
    description: Swift.String
    /**
     * A text representation of the random forest classifier that’s suitable
 
for output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the random forest classifier shown in a playground.
     */
    playgroundDescription: any
}