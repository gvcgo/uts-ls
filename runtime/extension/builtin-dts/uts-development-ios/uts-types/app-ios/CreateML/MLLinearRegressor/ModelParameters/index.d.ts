export * from "./ValidationData"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLLinearRegressor{
    /**
     * Parameters that affect the process of training a model.
     */
    export class ModelParameters{
        validationData: CreateML.MLDataTable
        validation: CreateML.MLLinearRegressor.ModelParameters.ValidationData
        maxIterations: Swift.Int
        l1Penalty: Swift.Double
        l2Penalty: Swift.Double
        stepSize: Swift.Double
        convergenceThreshold: Swift.Double
        featureRescaling: Swift.Bool
        /**
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel l1Penalty
         * @paramLabel l2Penalty
         * @paramLabel stepSize
         * @paramLabel convergenceThreshold
         * @paramLabel featureRescaling
         */
        constructor(validation: CreateML.MLLinearRegressor.ModelParameters.ValidationData, maxIterations: Swift.Int, l1Penalty: Swift.Double, l2Penalty: Swift.Double, stepSize: Swift.Double, convergenceThreshold: Swift.Double, featureRescaling: Swift.Bool);
        /**
         * @paramLabel validationData
         * @paramLabel maxIterations
         * @paramLabel l1Penalty
         * @paramLabel l2Penalty
         * @paramLabel stepSize
         * @paramLabel convergenceThreshold
         * @paramLabel featureRescaling
         */
        constructor(validationData: CreateML.MLDataTable, maxIterations: Swift.Int, l1Penalty: Swift.Double, l2Penalty: Swift.Double, stepSize: Swift.Double, convergenceThreshold: Swift.Double, featureRescaling: Swift.Bool);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}