import * as Estimator from 'Estimator';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as TabularData from 'TabularData';

export class UpdatableTabularEstimatorToSupervisedAdaptor<Estimator, Annotation>{
    annotationColumnID: TabularData.ColumnID<Annotation>
    estimator: Estimator
    /**
     * @paramLabel _
     * @paramLabel annotationColumnID
     */
    constructor<Estimator, Annotation>(param1: Estimator, annotationColumnID: TabularData.ColumnID<Annotation>);
    makeTransformer<Estimator, Annotation>(): Estimator.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Estimator, Annotation>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): Estimator.Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Estimator, Annotation>(param1: Estimator.Transformer, _with: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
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