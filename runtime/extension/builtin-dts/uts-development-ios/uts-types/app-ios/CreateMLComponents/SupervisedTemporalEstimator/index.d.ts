import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface SupervisedTemporalEstimator<Self.Annotation, Self.Transformer>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<SupervisedTemporalEstimator, InputSequence, FeatureSequence>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<SupervisedTemporalEstimator, InputSequence, Validation, FeatureSequence>(to: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<SupervisedTemporalEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<SupervisedTemporalEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedTemporalEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel to
     */
    fitted<SupervisedTemporalEstimator, InputSequence, FeatureSequence>(to: InputSequence): Self.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     */
    fitted<SupervisedTemporalEstimator, InputSequence, Validation, FeatureSequence>(to: InputSequence, validateOn: Validation): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<SupervisedTemporalEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<SupervisedTemporalEstimator>(from: Foundation.URL): Self.Transformer;
}