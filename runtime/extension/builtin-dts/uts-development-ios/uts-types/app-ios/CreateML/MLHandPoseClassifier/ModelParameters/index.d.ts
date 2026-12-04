export * from "./ValidationData"
export * from "./ModelAlgorithmType"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLHandPoseClassifier{
    /**
     * A set of parameters that affect the training process of a hand pose
 
classifier task.
     */
    export class ModelParameters{
        validation: CreateML.MLHandPoseClassifier.ModelParameters.ValidationData
        batchSize: Swift.Int
        maximumIterations: Swift.Int
        augmentationOptions: CreateML.MLHandPoseClassifier.ImageAugmentationOptions
        algorithm: CreateML.MLHandPoseClassifier.ModelParameters.ModelAlgorithmType
        /**
         * @paramLabel validation
         * @paramLabel batchSize
         * @paramLabel maximumIterations
         * @paramLabel augmentationOptions
         * @paramLabel algorithm
         */
        constructor(validation: CreateML.MLHandPoseClassifier.ModelParameters.ValidationData, batchSize: Swift.Int, maximumIterations: Swift.Int, augmentationOptions: CreateML.MLHandPoseClassifier.ImageAugmentationOptions, algorithm: CreateML.MLHandPoseClassifier.ModelParameters.ModelAlgorithmType);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}