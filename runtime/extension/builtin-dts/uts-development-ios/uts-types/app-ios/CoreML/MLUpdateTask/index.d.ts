import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * A task that updates a model with additional training data.
 */
export class MLUpdateTask extends CoreML.MLTask{
    /**
     * @paramLabel forModelAt
     * @paramLabel trainingData
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    constructor(forModelAt: Foundation.URL, trainingData: CoreML.MLBatchProvider, configuration: CoreML.MLModelConfiguration, completionHandler: (param0: (CoreML.MLUpdateContext))=> void);
    /**
     * @paramLabel forModelAt
     * @paramLabel trainingData
     * @paramLabel completionHandler
     */
    constructor(forModelAt: Foundation.URL, trainingData: CoreML.MLBatchProvider, completionHandler: (param0: (CoreML.MLUpdateContext))=> void);
    /**
     * @paramLabel forModelAt
     * @paramLabel trainingData
     * @paramLabel configuration
     * @paramLabel progressHandlers
     */
    constructor(forModelAt: Foundation.URL, trainingData: CoreML.MLBatchProvider, configuration: CoreML.MLModelConfiguration, progressHandlers: CoreML.MLUpdateProgressHandlers);
    /**
     * @paramLabel forModelAt
     * @paramLabel trainingData
     * @paramLabel progressHandlers
     */
    constructor(forModelAt: Foundation.URL, trainingData: CoreML.MLBatchProvider, progressHandlers: CoreML.MLUpdateProgressHandlers);
    /**
     * @paramLabel withParameters
     */
    resume(withParameters: ): void;
}