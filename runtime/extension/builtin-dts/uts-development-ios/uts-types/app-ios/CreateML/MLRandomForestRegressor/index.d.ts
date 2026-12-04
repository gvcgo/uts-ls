export * from "./ModelParameters"

import * as Foundation from 'Foundation';
import * as TabularData from 'TabularData';
import * as CreateML from 'CreateML';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * A regressor based on a collection of decision trees trained on subsets of
 
the data.
 */
export class MLRandomForestRegressor{
    /**
     * The underlying Core ML model stored in memory.
     */
    model: CoreML.MLModel
    /**
     * The name of the column you selected at initialization to define which
 
feature the regressor predicts.
     */
    targetColumn: Swift.String
    /**
     * The names of the columns you selected at initialization to train the
 
regressor.
     */
    featureColumns: Swift.String[]
    /**
     * The underlying parameters used when training the model.
     */
    modelParameters: CreateML.MLRandomForestRegressor.ModelParameters
    /**
     * Measurements of the regressor’s performance on the training data set.
     */
    trainingMetrics: CreateML.MLRegressorMetrics
    /**
     * Measurements of the regressor’s performance on the validation data set.
     */
    validationMetrics: CreateML.MLRegressorMetrics
    /**
     * Creates a random tree regressor.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters);
    /**
     * Creates a random tree regressor.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters);
    /**
     * Creates a random tree regressor.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Trains a random forest regressor.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLRandomForestRegressor>;
    /**
     * Trains a random forest regressor.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLRandomForestRegressor>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLDataTable, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestRegressor>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel targetColumn
     * @paramLabel featureColumns
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: TabularData.DataFrame, targetColumn: Swift.String, featureColumns: Swift.String[], parameters: CreateML.MLRandomForestRegressor.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestRegressor>;
    /**
     * Restores an existing training session.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLRandomForestRegressor>;
    /**
     * Resumes a training session from the last checkpoint if available.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLRandomForestRegressor>): CreateML.MLJob<CreateML.MLRandomForestRegressor>;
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
    evaluation(on: TabularData.DataFrame): CreateML.MLRegressorMetrics;
    /**
     * Computes the metrics for the given testing data.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLDataTable): CreateML.MLRegressorMetrics;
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
     * A text representation of the random forest regressor.
     */
    description: Swift.String
    /**
     * A text representation of the random forest regressor that’s suitable for
 
output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the random forest regressor shown in a playground.
     */
    playgroundDescription: any
}