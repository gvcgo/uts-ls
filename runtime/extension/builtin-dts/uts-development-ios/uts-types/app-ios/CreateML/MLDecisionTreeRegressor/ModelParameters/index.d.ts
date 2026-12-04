export * from "./ValidationData"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLDecisionTreeRegressor{
    /**
     * Parameters that affect the process of training a model.
     */
    export class ModelParameters{
        validationData: CreateML.MLDataTable
        validation: CreateML.MLDecisionTreeRegressor.ModelParameters.ValidationData
        maxDepth: Swift.Int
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
        constructor(validation: CreateML.MLDecisionTreeRegressor.ModelParameters.ValidationData, maxDepth: Swift.Int, minLossReduction: Swift.Double, minChildWeight: Swift.Double, randomSeed: Swift.Int);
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