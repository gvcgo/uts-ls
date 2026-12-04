import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class UpdatableSupervisedEstimatorToTemporalAdaptor<Base, Base.Annotation>{
    /**
     * @paramLabel _
     */
    constructor<Base, Base.Annotation>(param1: Base);
    makeTransformer<Base, Base.Annotation>(): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Base, InputSequence, FeatureSequence, Base.Annotation>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel validateOn
     * @paramLabel eventHandler
     */
    fitted<Base, InputSequence, Validation, FeatureSequence, Base.Annotation>(to: InputSequence, validateOn: Validation, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Base, InputSequence, FeatureSequence, Base.Annotation>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Base, Base.Annotation>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Base, Base.Annotation>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Base, Base.Annotation>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Base, Base.Annotation>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
}