import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class SupervisedEstimatorToTemporalAdaptor<Base, Base.Annotation>{
    /**
     * @paramLabel _
     */
    constructor<Base, Base.Annotation>(param1: Base);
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
     * @paramLabel to
     */
    encode<Base, Base.Annotation>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Base, Base.Annotation>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
}