import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableEstimator<UpdatableEstimator> extends Estimator{
    makeTransformer<UpdatableEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableEstimator, InputSequence>(param1: Self.Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableEstimator, InputSequence>(param1: Self.Transformer, _with: InputSequence): void;
    /**
     * @paramLabel annotationType
     */
    adaptedAsSupervised<UpdatableEstimator, Annotation>(annotationType: Annotation): CreateMLComponents.UpdatableEstimatorToSupervisedAdaptor<UpdatableEstimator, Annotation>;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableEstimator, Other>(param1: Other): some;
    adaptedAsTemporal<UpdatableEstimator>(): CreateMLComponents.UpdatableEstimatorToTemporalAdaptor<UpdatableEstimator>;
}