import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableSupervisedTabularEstimator<UpdatableSupervisedTabularEstimator> extends SupervisedTabularEstimator{
    makeTransformer<UpdatableSupervisedTabularEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableSupervisedTabularEstimator>(param1: Self.Transformer, _with: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableSupervisedTabularEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableSupervisedTabularEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableSupervisedTabularEstimator>(param1: Self.Transformer, _with: TabularData.DataFrame): void;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTabularEstimator, Other, Self.Annotation>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTabularEstimator, Other, Self.Annotation>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedTabularEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    writeWithOptimizer<UpdatableSupervisedTabularEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    readWithOptimizer<UpdatableSupervisedTabularEstimator>(from: Foundation.URL): Self.Transformer;
}