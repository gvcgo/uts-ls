import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class UpdatableEstimatorToTemporalAdaptor<Base>{
    /**
     * @paramLabel _
     */
    constructor<Base>(param1: Base);
    makeTransformer<Base>(): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Base, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Base, InputSequence, InputSequence.Element>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Base>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Base>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Base>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Base>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
}