export * from "./Transformer"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class MinMaxScaler<Element>{
    range: Swift.ClosedRange<Element>
    /**
     * @paramLabel range
     */
    constructor<Element>(range: Swift.ClosedRange<Element>);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Element = S.Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.MinMaxScaler;
}