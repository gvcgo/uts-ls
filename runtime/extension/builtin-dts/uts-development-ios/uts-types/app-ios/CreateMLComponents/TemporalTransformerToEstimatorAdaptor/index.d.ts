import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class TemporalTransformerToEstimatorAdaptor<Transformer>{
    transformer: Transformer
    /**
     * @paramLabel _
     */
    constructor<Transformer>(param1: Transformer);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Transformer, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Transformer>(param1: Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Transformer>(from: CreateMLComponents.EstimatorDecoder): Transformer;
}