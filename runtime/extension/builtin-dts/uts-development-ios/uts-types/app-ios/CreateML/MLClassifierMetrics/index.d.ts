import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * Metrics you use to evaluate a classifier’s performance.
 */
export class MLClassifierMetrics{
    /**
     * The underlying error present when the metrics are invalid.
     */
    error: Error
    /**
     * A Boolean value indicating whether the classifier model was able to
 
calculate metrics.
     */
    isValid: Swift.Bool
    /**
     * The fraction of incorrectly labeled examples.
     */
    classificationError: Swift.Double
    /**
     * A table comparing the actual and predicted labels for each
 
classification category.
     */
    confusion: CreateML.MLDataTable
    /**
     * A data table listing the precision and recall percentages for each
 
category.
     */
    precisionRecall: CreateML.MLDataTable
    /**
     * Creates classifier metrics describing the quality of your model.
     * @paramLabel classificationError
     * @paramLabel confusion
     * @paramLabel precisionRecall
     */
    constructor(classificationError: Swift.Double, confusion: CreateML.MLDataTable, precisionRecall: CreateML.MLDataTable);
    /**
     * A text representation of the classifier metrics.
     */
    description: Swift.String
    /**
     * A text representation of the classifier metrics that’s suitable for
 
output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the classifier metrics shown in a playground.
     */
    playgroundDescription: any
}