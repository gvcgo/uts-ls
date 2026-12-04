import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface Estimator<Self.Transformer>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Estimator, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Estimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel to
     */
    fitted<Estimator, S>(to: S): Self.Transformer;
    /**
     * @paramLabel annotationType
     */
    adaptedAsSupervised<Estimator, Annotation>(annotationType: Annotation): CreateMLComponents.EstimatorToSupervisedAdaptor<Estimator, Annotation>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Estimator, Self.Transformer>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Estimator, Self.Transformer>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<Estimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<Estimator>(from: Foundation.URL): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
    adaptedAsTemporal<Estimator>(): CreateMLComponents.EstimatorToTemporalAdaptor<Estimator>;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<Estimator, Other>(param1: Other): some;
}