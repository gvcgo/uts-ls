import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface SupervisedEstimator<Self.Annotation, Self.Transformer>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<SupervisedEstimator, Input>(to: Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<SupervisedEstimator, Input, Validation>(to: Input, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<SupervisedEstimator>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<SupervisedEstimator>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<SupervisedEstimator, Self.Transformer>(param1: Self.Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<SupervisedEstimator, Self.Transformer>(from: CreateMLComponents.EstimatorDecoder): Self.Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     * @paramLabel overwrite
     */
    write<SupervisedEstimator>(param1: Self.Transformer, to: Foundation.URL, overwrite: Swift.Bool): void;
    /**
     * @paramLabel from
     */
    read<SupervisedEstimator>(from: Foundation.URL): Self.Transformer;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel to
     */
    fitted<SupervisedEstimator, Input>(to: Input): Self.Transformer;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     */
    fitted<SupervisedEstimator, Input, Validation>(to: Input, validateOn: Validation): Self.Transformer;
    adaptedAsTemporal<SupervisedEstimator, Self.Annotation>(): CreateMLComponents.SupervisedEstimatorToTemporalAdaptor<SupervisedEstimator>;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
    /**
     * @paramLabel _
     */
    appending<SupervisedEstimator, Other>(param1: Other): some;
}