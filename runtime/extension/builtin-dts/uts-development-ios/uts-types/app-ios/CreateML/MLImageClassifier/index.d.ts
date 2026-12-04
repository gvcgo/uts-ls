export * from "./DataSource"
export * from "./ImageAugmentationOptions"
export * from "./CustomFeatureExtractor"
export * from "./FeatureExtractorType"
export * from "./ModelParameters"

import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CreateML from 'CreateML';
import * as CoreML from 'CoreML';

/**
 * A model you train to classify images.
 */
export class MLImageClassifier{
    /**
     * The underlying Core ML model of the image classifier stored in memory.
     */
    model: CoreML.MLModel
    /**
     * The model configuration parameters the image classifier used during its
 
training session.
     */
    modelParameters: CreateML.MLImageClassifier.ModelParameters
    /**
     * Measurements of the image classifier’s performance on the training
 
dataset.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the image classifier’s performance on the validation
 
dataset.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates an image classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLImageClassifier.DataSource, parameters: CreateML.MLImageClassifier.ModelParameters);
    /**
     * Creates an image classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: , parameters: CreateML.MLImageClassifier.ModelParameters);
    /**
     * Creates an image classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Begins an asynchronous image classifier training session with a training
 
dataset represented by a data source.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLImageClassifier.DataSource, parameters: CreateML.MLImageClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLImageClassifier>;
    /**
     * Creates or restores a training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLImageClassifier.DataSource, parameters: CreateML.MLImageClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLImageClassifier>;
    /**
     * Creates an asynchronous training session for an image classifier by
 
restoring an existing training session’s state from its parameters.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLImageClassifier>;
    /**
     * Begins or continues an asynchronous image classifier training session.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLImageClassifier>): CreateML.MLJob<CreateML.MLImageClassifier>;
    /**
     * Generates a prediction for an image at the URL.
     * @paramLabel from
     */
    prediction(from: CoreGraphics.CGImage): Swift.String;
    /**
     * Generates a prediction for an image at the URL.
     * @paramLabel from
     */
    prediction(from: Foundation.URL): Swift.String;
    /**
     * Generates predictions for an array of images.
     * @paramLabel from
     */
    predictions(from: Foundation.URL[]): Swift.String[];
    /**
     * Generates metrics describing the image classifier’s performance on
 
labeled images represented by a dictionary.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLImageClassifier.DataSource): CreateML.MLClassifierMetrics;
    /**
     * Generates metrics describing the image classifier’s performance on
 
labeled images represented by a dictionary.
     * @paramLabel on
     */
    evaluation(on: ): CreateML.MLClassifierMetrics;
    /**
     * Exports the image classifier as a Core ML model file to the file path.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the image classifier as a Core ML model file to the file path.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * A text representation of the image classifier.
     */
    description: Swift.String
    /**
     * A text representation of the image classifier that’s suitable for output
 
during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the image classifier shown in a playground.
     */
    playgroundDescription: any
}