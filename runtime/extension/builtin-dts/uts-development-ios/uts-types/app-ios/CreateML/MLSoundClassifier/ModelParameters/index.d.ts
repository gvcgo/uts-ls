export * from "./ClassifierType"
export * from "./FeatureExtractorType"
export * from "./FeaturePrintType"
export * from "./ModelAlgorithmType"
export * from "./ValidationData"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLSoundClassifier{
    /**
     * Parameters that affect the process of training a sound-classifier model.
     */
    export class ModelParameters{
        validation: CreateML.MLSoundClassifier.ModelParameters.ValidationData
        maxIterations: Swift.Int
        overlapFactor: Swift.Double
        algorithm: CreateML.MLSoundClassifier.ModelParameters.ModelAlgorithmType
        featureExtractionTimeWindowSize: Swift.Double
        /**
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel overlapFactor
         * @paramLabel algorithm
         */
        constructor(validation: CreateML.MLSoundClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, overlapFactor: Swift.Double, algorithm: CreateML.MLSoundClassifier.ModelParameters.ModelAlgorithmType);
        /**
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel overlapFactor
         */
        constructor(validation: CreateML.MLSoundClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, overlapFactor: Swift.Double);
        /**
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel overlapFactor
         * @paramLabel algorithm
         * @paramLabel featureExtractionTimeWindowSize
         */
        constructor(validation: CreateML.MLSoundClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, overlapFactor: Swift.Double, algorithm: CreateML.MLSoundClassifier.ModelParameters.ModelAlgorithmType, featureExtractionTimeWindowSize: Swift.Double);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}