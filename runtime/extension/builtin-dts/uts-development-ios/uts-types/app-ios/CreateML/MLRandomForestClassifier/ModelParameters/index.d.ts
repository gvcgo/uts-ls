export * from "./ValidationData"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLRandomForestClassifier{
    /**
     * Parameters that affect the process of training a model.
     */
    export class ModelParameters{
        validationData: CreateML.MLDataTable
        validation: CreateML.MLRandomForestClassifier.ModelParameters.ValidationData
        maxDepth: Swift.Int
        maxIterations: Swift.Int
        minLossReduction: Swift.Double
        minChildWeight: Swift.Double
        randomSeed: Swift.Int
        rowSubsample: Swift.Double
        columnSubsample: Swift.Double
        /**
         * @paramLabel validation
         * @paramLabel maxDepth
         * @paramLabel maxIterations
         * @paramLabel minLossReduction
         * @paramLabel minChildWeight
         * @paramLabel randomSeed
         * @paramLabel rowSubsample
         * @paramLabel columnSubsample
         */
        constructor(validation: CreateML.MLRandomForestClassifier.ModelParameters.ValidationData, maxDepth: Swift.Int, maxIterations: Swift.Int, minLossReduction: Swift.Double, minChildWeight: Swift.Double, randomSeed: Swift.Int, rowSubsample: Swift.Double, columnSubsample: Swift.Double);
        /**
         * @paramLabel validationData
         * @paramLabel maxDepth
         * @paramLabel maxIterations
         * @paramLabel minLossReduction
         * @paramLabel minChildWeight
         * @paramLabel randomSeed
         * @paramLabel rowSubsample
         * @paramLabel columnSubsample
         */
        constructor(validationData: CreateML.MLDataTable, maxDepth: Swift.Int, maxIterations: Swift.Int, minLossReduction: Swift.Double, minChildWeight: Swift.Double, randomSeed: Swift.Int, rowSubsample: Swift.Double, columnSubsample: Swift.Double);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}