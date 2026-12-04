import * as Swift from 'Swift';
import * as TabularData from 'TabularData';
import * as CreateMLComponents from 'CreateMLComponents';

export class ComposedTabularTransformer<Inner, Outer>{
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
    applied<Inner, Outer>(to: TabularData.DataFrame, eventHandler: (param0: (CreateMLComponents.Event))=> void): TabularData.DataFrame;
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