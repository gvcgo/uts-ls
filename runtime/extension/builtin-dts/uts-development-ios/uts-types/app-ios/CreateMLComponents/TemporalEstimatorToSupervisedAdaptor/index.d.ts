import * as Estimator from 'Estimator';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class TemporalEstimatorToSupervisedAdaptor<Estimator, Annotation>{
    estimator: Estimator
    /**
     * @paramLabel _
     */
    constructor<Estimator, Annotation>(param1: Estimator);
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
     * @paramLabel to
     */
    encode<Estimator, Annotation>(param1: Estimator.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator, Annotation>(from: CreateMLComponents.EstimatorDecoder): Estimator.Transformer;
}