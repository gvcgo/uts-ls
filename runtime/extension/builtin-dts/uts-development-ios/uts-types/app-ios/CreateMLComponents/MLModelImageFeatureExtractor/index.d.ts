export * from "./Error"

import * as Foundation from 'Foundation';
import * as CoreImage from 'CoreImage';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

export class MLModelImageFeatureExtractor{
    model: CoreML.MLModel
    inputName: Swift.String
    outputName: Swift.String
    /**
     * @paramLabel model
     * @paramLabel inputName
     * @paramLabel outputName
     * @paramLabel context
     */
    constructor(model: CoreML.MLModel, inputName: Swift.String, outputName: Swift.String, context: CoreImage.CIContext);
    /**
     * @paramLabel contentsOf
     * @paramLabel configuration
     * @paramLabel inputName
     * @paramLabel outputName
     * @paramLabel context
     */
    constructor(contentsOf: Foundation.URL, configuration: CoreML.MLModelConfiguration, inputName: Swift.String, outputName: Swift.String, context: CoreImage.CIContext);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CoreImage.CIImage, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreML.MLShapedArray<Swift.Float>;
}