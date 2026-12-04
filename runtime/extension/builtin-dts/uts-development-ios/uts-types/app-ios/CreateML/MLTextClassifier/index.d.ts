export * from "./FeatureExtractorType"
export * from "./ModelAlgorithmType"
export * from "./ModelParameters"
export * from "./DataSource"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateML from 'CreateML';
import * as CoreML from 'CoreML';

/**
 * A model you train to classify natural language text.
 */
export class MLTextClassifier{
    /**
     * The underlying Core ML model of the text classifier.
     */
    model: CoreML.MLModel
    /**
     * The configuration parameters that the text classifier used for training
 
during initialization.
     */
    modelParameters: CreateML.MLTextClassifier.ModelParameters
    /**
     * Measurements of the classifier’s performance on the training data set.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the classifier’s performance on the validation data set.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates an instance of text classifier given a table and the names of the columns containing text and labels therein.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLTextClassifier.DataSource, parameters: CreateML.MLTextClassifier.ModelParameters);
    /**
     * Creates an instance of text classifier given a table and the names of the columns containing text and labels therein.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: , parameters: CreateML.MLTextClassifier.ModelParameters);
    /**
     * Creates an instance of text classifier given a table and the names of the columns containing text and labels therein.
     * @paramLabel trainingData
     * @paramLabel textColumn
     * @paramLabel labelColumn
     * @paramLabel parameters
     */
    constructor(trainingData: TabularData.DataFrame, textColumn: Swift.String, labelColumn: Swift.String, parameters: CreateML.MLTextClassifier.ModelParameters);
    /**
     * Creates an instance of text classifier given a table and the names of the columns containing text and labels therein.
     * @paramLabel trainingData
     * @paramLabel textColumn
     * @paramLabel labelColumn
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLDataTable, textColumn: Swift.String, labelColumn: Swift.String, parameters: CreateML.MLTextClassifier.ModelParameters);
    /**
     * Classifies a string with a label.
     * @paramLabel from
     */
    prediction(from: Swift.String): Swift.String;
    /**
     * Classifies a data column with labels.
     * @paramLabel from
     */
    predictions(from: Swift.String[]): Swift.String[];
    /**
     * Classifies a data column with labels.
     * @paramLabel from
     */
    predictions(from: CreateML.MLDataColumn<Swift.String>): CreateML.MLDataColumn<Swift.String>;
    /**
     * Predicts multiple possible labels and their confidence scores for the
 
specified string.
     * @paramLabel from
     */
    predictionWithConfidence(from: Swift.String): ;
    /**
     * Predicts multiple possible labels and their confidence scores for each
 
string in the specified data column.
     * @paramLabel from
     */
    predictionsWithConfidence(from: Swift.String[]): [];
    /**
     * Predicts multiple possible labels and their confidence scores for each
 
string in the specified data column.
     * @paramLabel from
     */
    predictionsWithConfidence(from: CreateML.MLDataColumn<Swift.String>): CreateML.MLDataColumn;
    /**
     * Computes testing metrics on the given table and the names of the columns containing text and labels therein
     * @paramLabel on
     */
    evaluation(on: CreateML.MLTextClassifier.DataSource): CreateML.MLClassifierMetrics;
    /**
     * Computes testing metrics on the given table and the names of the columns containing text and labels therein
     * @paramLabel on
     */
    evaluation(on: ): CreateML.MLClassifierMetrics;
    /**
     * Computes testing metrics on the given table and the names of the columns containing text and labels therein
     * @paramLabel on
     * @paramLabel textColumn
     * @paramLabel labelColumn
     */
    evaluation(on: TabularData.DataFrame, textColumn: Swift.String, labelColumn: Swift.String): CreateML.MLClassifierMetrics;
    /**
     * Computes testing metrics on the given table and the names of the columns containing text and labels therein
     * @paramLabel on
     * @paramLabel textColumn
     * @paramLabel labelColumn
     */
    evaluation(on: CreateML.MLDataTable, textColumn: Swift.String, labelColumn: Swift.String): CreateML.MLClassifierMetrics;
    /**
     * Exports the text classifier as a Core ML model file at the specified
 
file path.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the text classifier as a Core ML model file at the specified
 
file path.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * A text representation of the text classifier.
     */
    description: Swift.String
    /**
     * A text representation of the text classifier that’s suitable for output
 
during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the text classifier in a playground.
     */
    playgroundDescription: any
}