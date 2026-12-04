export * from "./Transformer"
export * from "./NormalizationStrategy"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class NormalizationScaler<Element>{
    norm: CreateMLComponents.NormalizationScaler
    /**
     * @paramLabel norm
     */
    constructor<Element>(norm: CreateMLComponents.NormalizationScaler);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    fitted<Element = S.Element, S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.NormalizationScaler;
}