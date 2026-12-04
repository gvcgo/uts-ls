import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernOrderedListEntry{
    constructor();
    /**
     * @paramLabel pair
     * @paramLabel value
     */
    constructor(pair: CoreText.KernKerningPair, value: Swift.Int16);
}