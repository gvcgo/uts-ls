import * as CreateMLComponents from 'CreateMLComponents';

export class TransformerToTemporalAdaptor<Base>{
    /**
     * @paramLabel _
     */
    constructor<Base>(param1: Base);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Base, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.AnyTemporalSequence<Base.Output>;
}