import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class PreprocessingSupervisedEstimator<Preprocessor, Estimator>{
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
    preprocessed<Preprocessor, Estimator, S>(from: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Swift.AnySequence<CreateMLComponents.AnnotatedFeature>;
    /**
     * @paramLabel toPreprocessed
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator, S>(toPreprocessed: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel toPreprocessed
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator, Input, Validation>(toPreprocessed: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator, InputSequence>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Preprocessor, Estimator, InputSequence, Validation>(to: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Preprocessor, Estimator>(param1: CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Preprocessor, Estimator>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
}