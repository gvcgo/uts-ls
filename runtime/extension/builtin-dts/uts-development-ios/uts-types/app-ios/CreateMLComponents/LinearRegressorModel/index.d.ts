import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as CoreML from 'CoreML';

export class LinearRegressorModel<Scalar>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): Scalar;
}