import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';

export class FullyConnectedNetworkRegressor<Scalar>{
    configuration: CreateMLComponents.FullyConnectedNetworkConfiguration
    /**
     * @paramLabel configuration
     */
    constructor<Scalar>(configuration: CreateMLComponents.FullyConnectedNetworkConfiguration);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Scalar, Input>(to: Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Scalar, Input, Validation>(to: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>;
    makeTransformer<Scalar>(): CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Scalar, InputSequence>(param1: CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel from
     */
    decode<Scalar>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Scalar>(param1: CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Scalar>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.FullyConnectedNetworkRegressorModel<Scalar>;
}