import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface TemporalTransformer<Self.OutputSequence>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<TemporalTransformer, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.OutputSequence;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other, Other.Annotation>(param1: Other): CreateMLComponents.PreprocessingUpdatableSupervisedTemporalEstimator<TemporalTransformer, CreateMLComponents.UpdatableSupervisedEstimatorToTemporalAdaptor>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableSupervisedTemporalEstimator<TemporalTransformer, Other>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingTemporalEstimator<TemporalTransformer, CreateMLComponents.EstimatorToTemporalAdaptor>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingTemporalEstimator<TemporalTransformer, Other>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.ComposedTemporalTransformer<TemporalTransformer, CreateMLComponents.TransformerToTemporalAdaptor>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.ComposedTemporalTransformer<TemporalTransformer, Other>;
    adaptedAsEstimator<TemporalTransformer>(): CreateMLComponents.TemporalTransformerToEstimatorAdaptor<TemporalTransformer>;
    adaptedAsUpdatableEstimator<TemporalTransformer>(): CreateMLComponents.TemporalTransformerToUpdatableEstimatorAdaptor<TemporalTransformer>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableTemporalEstimator<TemporalTransformer, CreateMLComponents.UpdatableEstimatorToTemporalAdaptor>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingUpdatableTemporalEstimator<TemporalTransformer, Other>;
    /**
     * @paramLabel to
     */
    export<TemporalTransformer>(to: Foundation.URL): void;
    /**
     * @paramLabel from
     */
    prediction<TemporalTransformer, S, Label>(from: S): Self.OutputSequence;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<TemporalTransformer, S, S.Element>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.OutputSequence[];
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<TemporalTransformer, S, TS, Annotation>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.AnnotatedFeature<Self.OutputSequence, Annotation>[];
    /**
     * @paramLabel _
     * @paramLabel eventHandler
     */
    callAsFunction<TemporalTransformer, S>(param1: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.OutputSequence;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    callAsFunction<TemporalTransformer, S, S.Element>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.OutputSequence[];
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other, Other.Annotation>(param1: Other): CreateMLComponents.PreprocessingSupervisedTemporalEstimator<TemporalTransformer, CreateMLComponents.SupervisedEstimatorToTemporalAdaptor>;
    /**
     * @paramLabel _
     */
    appending<TemporalTransformer, Other>(param1: Other): CreateMLComponents.PreprocessingSupervisedTemporalEstimator<TemporalTransformer, Other>;
}