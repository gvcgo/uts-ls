export * from "./ImageAugmentationOptions"
export * from "./DataSource"
export * from "./ModelParameters"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateML from 'CreateML';
import * as CoreML from 'CoreML';

/**
 * A task that creates a hand pose classification model by training with images
 
of people’s hands that you provide.
 */
export class MLHandPoseClassifier{
    /**
     * The underlying Core ML model of the hand pose classifier stored in
 
memory.
     */
    model: CoreML.MLModel
    /**
     * The hand pose model’s configuration parameters.
     */
    modelParameters: CreateML.MLHandPoseClassifier.ModelParameters
    /**
     * Measurements of the hand pose classifier’s performance on the training
 
dataset.
     */
    trainingMetrics: CreateML.MLClassifierMetrics
    /**
     * Measurements of the hand pose classifier’s performance on the validation
 
dataset.
     */
    validationMetrics: CreateML.MLClassifierMetrics
    /**
     * Creates a hand pose classifier by starting a synchronous training
 
session.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLHandPoseClassifier.DataSource, parameters: CreateML.MLHandPoseClassifier.ModelParameters);
    /**
     * Creates a hand pose classifier by starting a synchronous training
 
session.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Begins an asynchronous hand pose classifier’s training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLHandPoseClassifier.DataSource, parameters: CreateML.MLHandPoseClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLHandPoseClassifier>;
    /**
     * Creates an asynchronous hand pose classifier’s training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLHandPoseClassifier.DataSource, parameters: CreateML.MLHandPoseClassifier.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLHandPoseClassifier>;
    /**
     * Recreates an asynchronous hand pose classifier’s training session by
 
restoring its saved state from the file system.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLHandPoseClassifier>;
    /**
     * Begins or continues an asynchronous hand pose classifier’s training
 
session.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLHandPoseClassifier>): CreateML.MLJob<CreateML.MLHandPoseClassifier>;
    /**
     * Generates a hand pose prediction for an image.
     * @paramLabel from
     */
    prediction(from: Foundation.URL): [Swift.String, Swift.Double][];
    /**
     * Generates an array of hand pose predictions for each image in a URL
 
array.
     * @paramLabel from
     */
    predictions(from: Foundation.URL[]): [Swift.String, Swift.Double][][];
    /**
     * Generates metrics that describe the hand pose classifier’s performance
 
with a dataset of labeled images.
     * @paramLabel on
     */
    evaluation(on: CreateML.MLHandPoseClassifier.DataSource): CreateML.MLClassifierMetrics;
    /**
     * Exports the hand pose classifier as a Core ML model file to a file
 
system path.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the hand pose classifier as a Core ML model file to a file
 
system path.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * A text representation of the hand pose classifier.
     */
    description: Swift.String
    /**
     * A text representation of the hand pose classifier suitable for
 
debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the hand pose classifier that’s viewable in a
 
playground.
     */
    playgroundDescription: any
}