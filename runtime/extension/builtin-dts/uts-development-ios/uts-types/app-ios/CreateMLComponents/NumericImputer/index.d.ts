export * from "./Strategy"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class NumericImputer<Element>{
    strategy: CreateMLComponents.NumericImputer
    /**
     * @paramLabel _
     */
    constructor<Element>(param1: CreateMLComponents.NumericImputer);
    /**
     * @paramLabel constant
     */
    constructor<Element>(constant: Element);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ImputeTransformer<Element>;
}