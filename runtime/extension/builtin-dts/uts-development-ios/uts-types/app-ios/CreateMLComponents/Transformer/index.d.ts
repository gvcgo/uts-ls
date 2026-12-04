import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface Transformer{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Transformer>(to: Self.Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Output;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableSupervisedTemporalEstimator<CreateMLComponents.TransformerToTemporalAdaptor, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingTemporalEstimator<CreateMLComponents.TransformerToTemporalAdaptor, Other>;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Transformer, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Output[];
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Transformer, S, Annotation>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.AnnotatedFeature<Self.Output, Annotation>[];
    /**
     * @paramLabel _
     * @paramLabel eventHandler
     */
    callAsFunction<Transformer>(param1: Self.Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Output;
    /**
     * @paramLabel _
     * @paramLabel eventHandler
     */
    callAsFunction<Transformer, S>(param1: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Output[];
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingEstimator<Transformer, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingSupervisedEstimator<Transformer, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableEstimator<Transformer, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.ComposedTemporalTransformer<CreateMLComponents.TransformerToTemporalAdaptor, Other>;
    adaptedAsEstimator<Transformer>(): CreateMLComponents.TransformerToEstimatorAdaptor<Transformer>;
    adaptedAsUpdatableEstimator<Transformer>(): CreateMLComponents.TransformerToUpdatableEstimatorAdaptor<Transformer>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableTemporalEstimator<CreateMLComponents.TransformerToTemporalAdaptor, Other>;
    adaptedAsTemporal<Transformer>(): CreateMLComponents.TransformerToTemporalAdaptor<Transformer>;
    /**
     * @paramLabel to
     */
    export<Transformer>(to: Foundation.URL): void;
    /**
     * @paramLabel from
     */
    prediction<Transformer, Label>(from: Self.Input): CreateMLComponents.ClassificationDistribution<Label>;
    /**
     * @paramLabel from
     */
    prediction<Transformer, S, Label>(from: S): CreateMLComponents.ClassificationDistribution<Label>[];
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.ComposedTransformer<Transformer, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableSupervisedEstimator<Transformer, Other>;
    /**
     * @paramLabel _
     */
    appending<Transformer, Other>(param1: Other): CreateMLComponents.PreprocessingSupervisedTemporalEstimator<CreateMLComponents.TransformerToTemporalAdaptor, Other>;
}