import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class PreprocessingUpdatableSupervisedEstimator<Preprocessor, Estimator>{
    preprocessor: Preprocessor
    estimator: Estimator
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Preprocessor, Estimator>(param1: Preprocessor, param2: Estimator);
    makeTransformer<Preprocessor, Estimator>(): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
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
    fitted<Preprocessor, Estimator, InputSequence, Validation>(toPreprocessed: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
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
     * @paramLabel withPreprocessed
     * @paramLabel eventHandler
     */
    update<Preprocessor, Estimator, InputSequence>(param1: CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>, withPreprocessed: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Preprocessor, Estimator, InputSequence>(param1: CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Preprocessor, Estimator>(param1: CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Preprocessor, Estimator>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Preprocessor, Estimator>(param1: CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Preprocessor, Estimator>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.ComposedTransformer<Preprocessor, Estimator.Transformer>;
}