import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class TemporalTransformerToUpdatableEstimatorAdaptor<Transformer>{
    transformer: Transformer
    /**
     * @paramLabel _
     */
    constructor<Transformer>(param1: Transformer);
    makeTransformer<Transformer>(): Transformer;
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Transformer, InputSequence, InputSequence.Element>(to: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): Transformer;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel eventHandler
     */
    update<Transformer, InputSequence, InputSequence.Element>(param1: Transformer, _with: InputSequence, eventHandler: (param0: (CreateMLComponents.Event))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encode<Transformer>(param1: Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decode<Transformer>(from: CreateMLComponents.EstimatorDecoder): Transformer;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    encodeWithOptimizer<Transformer>(param1: Transformer, to: CreateMLComponents.EstimatorEncoder): void;
    /**
     * @paramLabel from
     */
    decodeWithOptimizer<Transformer>(from: CreateMLComponents.EstimatorDecoder): Transformer;
}