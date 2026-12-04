import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateMLComponents from 'CreateMLComponents';
import * as CoreML from 'CoreML';

export class MLModelTransformerAdaptor<Scalar>{
    model: CoreML.MLModel
    /**
     * @paramLabel contentsOf
     * @paramLabel configuration
     */
    constructor<Scalar>(contentsOf: Foundation.URL, configuration: CoreML.MLModelConfiguration);
    /**
     * @paramLabel model
     */
    constructor<Scalar>(model: CoreML.MLModel);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreML.MLShapedArray<Scalar>;
}