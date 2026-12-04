export * from "./DataSource"
export * from "./VideoAugmentationOptions"
export * from "./ModelParameters"
export * from "./Prediction"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateML from 'CreateML';
import * as CoreML from 'CoreML';

/**
 * A task that creates a hand action classification model by training with
 
videos of people’s hand movements that you provide.
 */
export class MLHandActionClassifier{
    /**
     * The underlying Core ML model of the hand action classifier stored in
 
memory.
     */
    model: CoreML.MLModel
    /**
     * The hand action model’s configuration parameters.
     */
    modelParameters: CreateML.MLHandActionClassifier.ModelParameters
    /**
     * Measurements of the hand action classifier’s performance on the training
 
dataset.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the hand action classifier’s performance on the
 
validation dataset.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates a hand action classifier by starting a synchronous training
 
session.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLHandActionClassifier.DataSource, parameters: CreateML.MLHandActionClassifier.ModelParameters);
    /**
     * Creates a hand action classifier by starting a synchronous training
 
session.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Begins an asynchronous hand action classifier’s training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLHandActionClassifier.DataSource, parameters: CreateML.MLHandActionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLHandActionClassifier>;
    /**
     * Creates an asynchronous hand action classifier’s training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLHandActionClassifier.DataSource, parameters: CreateML.MLHandActionClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLHandActionClassifier>;
    /**
     * Recreates an asynchronous hand action classifier’s training session by
 
restoring its saved state from the file system.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLHandActionClassifier>;
    /**
     * Begins or continues an asynchronous hand action classifier’s training
 
session.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLHandActionClassifier>): CreateML.MLJob<CreateML.MLHandActionClassifier>;
    /**
     * Generates a hand action prediction for a video.
     * @paramLabel from
     */
    prediction(from: Foundation.URL): CreateML.MLHandActionClassifier.Prediction[];
    /**
     * Generates an array of hand action predictions for each video in a URL
 
array.
     * @paramLabel from
     */
    predictions(from: Foundation.URL[]): CreateML.MLHandActionClassifier.Prediction[][];
    /**
     * Generates metrics describing the hand action classifier’s performance on
 
labeled videos.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLHandActionClassifier.DataSource): CreateML.MLClassifierMetrics;
    /**
     * Exports the hand action classifier as a Core ML model file to a file
 
system path.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the hand action classifier as a Core ML model file to a file
 
system path.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * A text representation of the hand action classifier.
     */
    description: Swift.String
    /**
     * A text representation of the hand action classifier suitable for
 
debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the hand action classifier that’s viewable in a
 
playground.
     */
    playgroundDescription: any
}