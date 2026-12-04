import * as Estimator from 'Estimator';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class UpdatableTemporalEstimatorToSupervisedAdaptor<Estimator, Annotation>{
    estimator: Estimator
    /**
     * @paramLabel _
     */
    constructor<Estimator, Annotation>(param1: Estimator);
    makeTransformer<Estimator, Annotation>(): Estimator.Transformer;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Estimator, Annotation, InputSequence, FeatureSequence>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): Estimator.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Estimator, Annotation, InputSequence, Validation, FeatureSequence>(to: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): Estimator.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Estimator, Annotation, InputSequence, FeatureSequence>(param1: Estimator.Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    update<Estimator, Annotation, InputSequence, Validation, FeatureSequence>(param1: Estimator.Transformer, _with: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Estimator, Annotation>(param1: Estimator.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator, Annotation>(from: CreateMLComponents.EstimatorDecoder): Estimator.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Estimator, Annotation>(param1: Estimator.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Estimator, Annotation>(from: CreateMLComponents.EstimatorDecoder): Estimator.Transformer;
}