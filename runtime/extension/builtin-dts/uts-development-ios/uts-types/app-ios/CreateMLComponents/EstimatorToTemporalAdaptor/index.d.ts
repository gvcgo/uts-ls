import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class EstimatorToTemporalAdaptor<Base>{
    /**
     * @paramLabel _
     */
    constructor<Base>(param1: Base);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Base, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Base>(param1: CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Base>(from: CreateMLComponents.EstimatorDecoder): CreateMLComponents.TransformerToTemporalAdaptor<Base.Transformer>;
}