import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface TemporalEstimator<Self.Transformer>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<TemporalEstimator, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<TemporalEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<TemporalEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel annotationType
     */
    adaptedAsSupervised<TemporalEstimator, Annotation>(annotationType: Annotation): CreateMLComponents.TemporalEstimatorToSupervisedAdaptor<TemporalEstimator, Annotation>;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<TemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel to
     */
    fitted<TemporalEstimator, InputSequence, InputSequence.Element>(to: InputSequence): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<TemporalEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<TemporalEstimator>(from: Foundation.URL): Self.Transformer;
}