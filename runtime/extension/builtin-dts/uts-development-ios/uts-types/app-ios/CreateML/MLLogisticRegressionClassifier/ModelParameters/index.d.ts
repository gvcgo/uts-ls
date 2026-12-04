export * from "./ValidationData"

import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLLogisticRegressionClassifier{
    /**
     * Parameters that affect the process of training a model.
     */
    export class ModelParameters{
        maxIterations: Swift.Int
        validationData: CreateML.MLDataTable
        validation: CreateML.MLLogisticRegressionClassifier.ModelParameters.ValidationData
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
        constructor(validation: CreateML.MLLogisticRegressionClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, l1Penalty: Swift.Double, l2Penalty: Swift.Double, stepSize: Swift.Double, convergenceThreshold: Swift.Double, featureRescaling: Swift.Bool);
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