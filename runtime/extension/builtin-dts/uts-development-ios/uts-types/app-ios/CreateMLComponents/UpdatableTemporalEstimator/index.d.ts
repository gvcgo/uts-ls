import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableTemporalEstimator<UpdatableTemporalEstimator> extends TemporalEstimator{
    makeTransformer<UpdatableTemporalEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableTemporalEstimator, InputSequence, InputSequence.Element>(param1: Self.Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableTemporalEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableTemporalEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel annotationType
     */
    adaptedAsSupervised<UpdatableTemporalEstimator, Annotation>(annotationType: Annotation): CreateMLComponents.UpdatableTemporalEstimatorToSupervisedAdaptor<UpdatableTemporalEstimator, Annotation>;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableTemporalEstimator, InputSequence, InputSequence.Element>(param1: Self.Transformer, _with: InputSequence): void;
}