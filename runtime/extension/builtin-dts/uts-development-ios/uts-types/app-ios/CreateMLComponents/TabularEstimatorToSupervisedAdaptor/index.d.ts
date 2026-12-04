import * as Estimator from 'Estimator';
import * as CreateMLComponents from 'CreateMLComponents';
import * as TabularData from 'TabularData';

export class TabularEstimatorToSupervisedAdaptor<Estimator, Annotation>{
    annotationColumnID: TabularData.ColumnID<Annotation>
    estimator: Estimator
    /**
     * @paramLabel _
     * @paramLabel annotationColumnID
     */
    constructor<Estimator, Annotation>(param1: Estimator, annotationColumnID: TabularData.ColumnID<Annotation>);
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Estimator, Annotation>(to: TabularData.DataFrame, validateOn: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): Estimator.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Estimator, Annotation>(param1: Estimator.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator, Annotation>(from: CreateMLComponents.EstimatorDecoder): Estimator.Transformer;
}