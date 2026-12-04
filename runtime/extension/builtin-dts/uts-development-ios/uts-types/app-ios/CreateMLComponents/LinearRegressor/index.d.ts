export * from "./Configuration"

import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';

export class LinearRegressor<Scalar>{
    configuration: CreateMLComponents.LinearRegressor
    /**
     * @paramLabel configuration
     */
    constructor<Scalar>(configuration: CreateMLComponents.LinearRegressor);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Scalar, Input>(to: Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.LinearRegressorModel<Scalar>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Scalar, Input, Validation>(to: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.LinearRegressorModel<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Scalar>(param1: CreateMLComponents.LinearRegressorModel<Scalar>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Scalar>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.LinearRegressorModel<Scalar>;
}