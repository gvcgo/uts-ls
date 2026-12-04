export * from "./Configuration"

import * as CoreML from 'CoreML';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class LogisticRegressionClassifier<Scalar, Label>{
    configuration: CreateMLComponents.LogisticRegressionClassifier
    labels: Swift.Set<Label>
    /**
     * @paramLabel labels
     * @paramLabel configuration
     */
    constructor<Scalar, Label>(labels: Swift.Set<Label>, configuration: CreateMLComponents.LogisticRegressionClassifier);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Scalar, Label, Input>(to: Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.LogisticRegressionClassifierModel<Scalar, Label>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Scalar, Label, Input, Validation>(to: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.LogisticRegressionClassifierModel<Scalar, Label>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Scalar, Label>(param1: CreateMLComponents.LogisticRegressionClassifierModel<Scalar, Label>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Scalar, Label>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.LogisticRegressionClassifierModel<Scalar, Label>;
}