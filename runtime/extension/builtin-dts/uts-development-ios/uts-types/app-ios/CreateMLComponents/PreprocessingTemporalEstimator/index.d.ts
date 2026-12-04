import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class PreprocessingTemporalEstimator<Preprocessor, Estimator>{
    preprocessor: Preprocessor
    estimator: Estimator
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Preprocessor, Estimator>(param1: Preprocessor, param2: Estimator);
    /**
     * @paramLabel from
     * @paramLabel eventHandler
     */
    preprocessed<Preprocessor, Estimator, InputSequence, InputSequence.Element>(from: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.PreprocessedFeatureSequence<Preprocessor.Output>[];
    /**
     * @paramLabel toPreprocessed
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator>(toPreprocessed: CreateMLComponents.PreprocessedFeatureSequence<Preprocessor.Output>[], eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTemporalTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTemporalTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Preprocessor, Estimator>(param1: CreateMLComponents.ComposedTemporalTransformer<Preprocessor, Estimator.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Preprocessor, Estimator>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ComposedTemporalTransformer<Preprocessor, Estimator.Transformer>;
}