import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableSupervisedTemporalEstimator<UpdatableSupervisedTemporalEstimator> extends SupervisedTemporalEstimator{
    makeTransformer<UpdatableSupervisedTemporalEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableSupervisedTemporalEstimator, InputSequence, FeatureSequence>(param1: Self.Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableSupervisedTemporalEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableSupervisedTemporalEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableSupervisedTemporalEstimator, InputSequence, FeatureSequence>(param1: Self.Transformer, _with: InputSequence): void;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    writeWithOptimizer<UpdatableSupervisedTemporalEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    readWithOptimizer<UpdatableSupervisedTemporalEstimator>(from: Foundation.URL): Self.Transformer;
}