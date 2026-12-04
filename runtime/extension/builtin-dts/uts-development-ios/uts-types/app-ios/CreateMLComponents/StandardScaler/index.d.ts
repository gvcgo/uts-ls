export * from "./Transformer"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class StandardScaler<Element>{
    constructor<Element>();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Element = S.Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.StandardScaler;
}