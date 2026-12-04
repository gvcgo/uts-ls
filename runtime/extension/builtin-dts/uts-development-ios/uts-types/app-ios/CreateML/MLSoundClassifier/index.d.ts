export * from "./DataSource"
export * from "./ModelParameters"
export * from "./FeatureExtractionParameters"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateML from 'CreateML';
import * as CoreML from 'CoreML';

/**
 * A machine learning model you train with audio files to recognize and
 
identify sounds on a device.
 */
export class MLSoundClassifier{
    /**
     * The underlying model instance of the sound classifier stored in memory.
     */
    model: CoreML.MLModel
    /**
     * The model configuration parameters the sound classifier used during its
 
training session.
     */
    modelParameters: CreateML.MLSoundClassifier.ModelParameters
    /**
     * Measurements of the sound classifier’s performance on the training
 
dataset.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the sound classifier’s performance on the validation
 
dataset.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates a sound classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLSoundClassifier.DataSource, parameters: CreateML.MLSoundClassifier.ModelParameters);
    /**
     * Creates a sound classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: , parameters: CreateML.MLSoundClassifier.ModelParameters);
    /**
     * Creates a sound classifier with a training dataset represented by a
 
dictionary.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Begins an asynchronous sound classifier training session with a training
 
dataset represented by a dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLSoundClassifier.DataSource, parameters: CreateML.MLSoundClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLSoundClassifier>;
    /**
     * Begins an asynchronous sound classifier training session with a training
 
dataset represented by a dictionary.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: , parameters: CreateML.MLSoundClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLSoundClassifier>;
    /**
     * Begins an asynchronous session that extracts sound features from a data
 
source of sound files.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static extractFeatures(trainingData: CreateML.MLSoundClassifier.DataSource, parameters: CreateML.MLSoundClassifier.FeatureExtractionParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLSoundClassifier.DataSource>;
    /**
     * Creates an asynchronous training session for a sound classifier.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLSoundClassifier.DataSource, parameters: CreateML.MLSoundClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLSoundClassifier>;
    /**
     * Creates an asynchronous training session for a sound classifier by
 
restoring an existing training session’s state from its parameters.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLSoundClassifier>;
    /**
     * Begins or continues an asynchronous training session for a sound
 
classifier.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLSoundClassifier>): CreateML.MLJob<CreateML.MLSoundClassifier>;
    /**
     * Generates metrics by evaluating the sound classifier’s performance on a
 
dataset represented by a dictionary.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLSoundClassifier.DataSource): CreateML.MLClassifierMetrics;
    /**
     * Generates metrics by evaluating the sound classifier’s performance on a
 
dataset represented by a dictionary.
     * @paramLabel on
     */
    evaluation(on: ): CreateML.MLClassifierMetrics;
    /**
     * Exports the sound classifier as a model file to a path in the file
 
system.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the sound classifier as a model file to a path in the file
 
system.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * Generates predictions that use an overlap factor and time window size
 
for an array of audio files.
     * @paramLabel from
     */
    predictions(from: Foundation.URL[]): Swift.String[];
    /**
     * Generates predictions that use an overlap factor and time window size
 
for an array of audio files.
     * @paramLabel from
     * @paramLabel overlapFactor
     * @paramLabel predictionTimeWindowSize
     */
    predictions(from: Foundation.URL[], overlapFactor: Swift.Double, predictionTimeWindowSize: Swift.Double): Swift.String[];
    /**
     * A text representation of the sound classifier.
     */
    description: Swift.String
    /**
     * A text representation of the sound classifier that’s suitable for output
 
during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the sound classifier in a playground.
     */
    playgroundDescription: any
}