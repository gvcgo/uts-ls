import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface UpdatableSupervisedEstimator<UpdatableSupervisedEstimator> extends SupervisedEstimator{
    makeTransformer<UpdatableSupervisedEstimator>(): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<UpdatableSupervisedEstimator, InputSequence>(param1: Self.Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<UpdatableSupervisedEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<UpdatableSupervisedEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<UpdatableSupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    writeWithOptimizer<UpdatableSupervisedEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    readWithOptimizer<UpdatableSupervisedEstimator>(from: Foundation.URL): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    update<UpdatableSupervisedEstimator, InputSequence>(param1: Self.Transformer, _with: InputSequence): void;
    adaptedAsTemporal<UpdatableSupervisedEstimator, Self.Annotation>(): CreateMLComponents.UpdatableSupervisedEstimatorToTemporalAdaptor<UpdatableSupervisedEstimator>;
}