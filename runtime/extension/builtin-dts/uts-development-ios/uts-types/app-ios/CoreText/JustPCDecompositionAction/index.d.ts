import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class JustPCDecompositionAction{
    constructor();
    /**
     * @paramLabel lowerLimit
     * @paramLabel upperLimit
     * @paramLabel order
     * @paramLabel count
     * @paramLabel glyphs
     */
    constructor(lowerLimit: Swift.Int32, upperLimit: Swift.Int32, order: Swift.UInt16, count: Swift.UInt16, glyphs: (Swift.UInt16));
}