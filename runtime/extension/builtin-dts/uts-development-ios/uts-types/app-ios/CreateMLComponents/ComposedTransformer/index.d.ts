import * as Swift from 'Swift';
import * as Inner from 'Inner';
import * as Outer from 'Outer';
import * as CreateMLComponents from 'CreateMLComponents';

export class ComposedTransformer<Inner, Outer>{
    inner: Inner
    outer: Outer
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Inner, Outer>(param1: Inner, param2: Outer);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Inner, Outer>(to: Inner.Input, eventHandler: (param0: (CreateMLComponents.Event))=> void): Outer.Output;
    debugDescription: Swift.String
    /**
     * @paramLabel to
     */
    encode<Inner, Outer>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Inner, Outer>(from: Swift.Decoder);
}