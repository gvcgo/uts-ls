export * from "./ValidationData"

import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLDecisionTreeClassifier{
    /**
     * Parameters that affect the process of training a model.
     */
    export class ModelParameters{
        maxDepth: Swift.Int
        validationData: CreateML.MLDataTable
        validation: CreateML.MLDecisionTreeClassifier.ModelParameters.ValidationData
        minLossReduction: Swift.Double
        minChildWeight: Swift.Double
        randomSeed: Swift.Int
        /**
         * @paramLabel validation
         * @paramLabel maxDepth
         * @paramLabel minLossReduction
         * @paramLabel minChildWeight
         * @paramLabel randomSeed
         */
        constructor(validation: CreateML.MLDecisionTreeClassifier.ModelParameters.ValidationData, maxDepth: Swift.Int, minLossReduction: Swift.Double, minChildWeight: Swift.Double, randomSeed: Swift.Int);
        /**
         * @paramLabel validationData
         * @paramLabel maxDepth
         * @paramLabel minLossReduction
         * @paramLabel minChildWeight
         * @paramLabel randomSeed
         */
        constructor(validationData: CreateML.MLDataTable, maxDepth: Swift.Int, minLossReduction: Swift.Double, minChildWeight: Swift.Double, randomSeed: Swift.Int);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}