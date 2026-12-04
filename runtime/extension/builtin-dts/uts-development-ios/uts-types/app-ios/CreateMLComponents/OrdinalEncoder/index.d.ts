export * from "./Transformer"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class OrdinalEncoder<Category>{
    constructor<Category>();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Category, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.OrdinalEncoder;
}