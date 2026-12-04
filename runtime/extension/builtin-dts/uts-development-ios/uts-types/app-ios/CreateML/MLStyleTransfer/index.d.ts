export * from "./ModelParameters"
export * from "./DataSource"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CreateML from 'CreateML';

/**
 * A model you train to apply an image’s style to other images or videos.
 */
export class MLStyleTransfer{
    /**
     * Creates a style transfer model with a training dataset represented by a
 
data source.
     * @paramLabel trainingData
     * @paramLabel parameters
     */
    constructor(trainingData: CreateML.MLStyleTransfer.DataSource, parameters: CreateML.MLStyleTransfer.ModelParameters);
    /**
     * Creates a style transfer model with a training dataset represented by a
 
data source.
     * @paramLabel checkpoint
     */
    constructor(checkpoint: CreateML.MLCheckpoint);
    /**
     * Begins an asynchronous style transfer model-training session.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static train(trainingData: CreateML.MLStyleTransfer.DataSource, parameters: CreateML.MLStyleTransfer.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLJob<CreateML.MLStyleTransfer>;
    /**
     * Creates an asynchronous training session for a style transfer model.
     * @paramLabel trainingData
     * @paramLabel parameters
     * @paramLabel sessionParameters
     */
    static makeTrainingSession(trainingData: CreateML.MLStyleTransfer.DataSource, parameters: CreateML.MLStyleTransfer.ModelParameters, sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLStyleTransfer>;
    /**
     * Creates an asynchronous training session for a style transfer model by
 
restoring an existing training session’s state from its parameters.
     * @paramLabel sessionParameters
     */
    static restoreTrainingSession(sessionParameters: CreateML.MLTrainingSessionParameters): CreateML.MLTrainingSession<CreateML.MLStyleTransfer>;
    /**
     * Begins or continues an asynchronous style transfer model-training
 
session.
     * @paramLabel _
     */
    static resume(param1: CreateML.MLTrainingSession<CreateML.MLStyleTransfer>): CreateML.MLJob<CreateML.MLStyleTransfer>;
    /**
     * Applies the style the model learned to an image.
     * @paramLabel image
     */
    stylize(image: CoreGraphics.CGImage): CoreGraphics.CGImage;
    /**
     * Exports the style transfer model as a Core ML model file to the file
 
path.
     * @paramLabel to
     * @paramLabel metadata
     */
    write(to: Foundation.URL, metadata: CreateML.MLModelMetadata): void;
    /**
     * Exports the style transfer model as a Core ML model file to the file
 
path.
     * @paramLabel toFile
     * @paramLabel metadata
     */
    write(toFile: Swift.String, metadata: CreateML.MLModelMetadata): void;
    /**
     * Initiates a download of the mlmodel assets required for Style Transfer training. This will be performed
 
automatically if needed at training time, but can be run independently prior to training.
     */
    static downloadAssets(): void;
    /**
     * A text representation of the style transfer model.
     */
    description: Swift.String
    /**
     * A text representation of the style transfer model that’s suitable for
 
output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the style transfer model shown in a playground.
     */
    playgroundDescription: any
}