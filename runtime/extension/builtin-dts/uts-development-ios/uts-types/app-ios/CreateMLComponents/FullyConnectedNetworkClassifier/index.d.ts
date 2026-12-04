import * as CoreML from 'CoreML';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class FullyConnectedNetworkClassifier<Scalar, Label>{
    configuration: CreateMLComponents.FullyConnectedNetworkConfiguration
    labels: Swift.Set<Label>
    /**
     * @paramLabel labels
     * @paramLabel configuration
     */
    constructor<Scalar, Label>(labels: Swift.Set<Label>, configuration: CreateMLComponents.FullyConnectedNetworkConfiguration);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Scalar, Label, Input>(to: Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Scalar, Label, Input, Validation>(to: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>;
    /**
     * @paramLabel from
     */
    decode<Scalar, Label>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Scalar, Label>(param1: CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Scalar, Label>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>;
    makeTransformer<Scalar, Label>(): CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Scalar, Label, InputSequence>(param1: CreateMLComponents.FullyConnectedNetworkClassifierModel<Scalar, Label>, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
}