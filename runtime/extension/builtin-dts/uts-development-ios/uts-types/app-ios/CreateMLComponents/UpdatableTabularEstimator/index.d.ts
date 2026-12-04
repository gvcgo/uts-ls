import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableTabularEstimator<UpdatableTabularEstimator> extends TabularEstimator{
    makeTransformer<UpdatableTabularEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableTabularEstimator>(param1: Self.Transformer, _with: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableTabularEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableTabularEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<UpdatableTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableTabularEstimator, Other, Other.Annotation>(param1: Other): some;
    /**
     * @paramLabel annotationColumnID
     */
    adaptedAsSupervised<UpdatableTabularEstimator, Annotation>(annotationColumnID: TabularData.ColumnID<Annotation>): CreateMLComponents.UpdatableTabularEstimatorToSupervisedAdaptor<UpdatableTabularEstimator, Annotation>;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableTabularEstimator>(param1: Self.Transformer, _with: TabularData.DataFrame): void;
}