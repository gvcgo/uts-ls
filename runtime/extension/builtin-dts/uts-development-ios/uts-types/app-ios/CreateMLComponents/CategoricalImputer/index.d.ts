export * from "./Strategy"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class CategoricalImputer<Element>{
    strategy: CreateMLComponents.CategoricalImputer
    /**
     * @paramLabel _
     */
    constructor<Element>(param1: CreateMLComponents.CategoricalImputer);
    /**
     * @paramLabel constant
     */
    constructor<Element>(constant: Element);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ImputeTransformer<Element>;
    debugDescription: Swift.String
}