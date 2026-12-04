import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';

export class LogisticRegressionClassifierModel<Scalar, Label>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar, Label>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ClassificationDistribution<Label>;
}