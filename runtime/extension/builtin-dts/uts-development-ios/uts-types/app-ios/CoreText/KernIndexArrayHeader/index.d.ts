import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernIndexArrayHeader{
    constructor();
    /**
     * @paramLabel glyphCount
     * @paramLabel kernValueCount
     * @paramLabel leftClassCount
     * @paramLabel rightClassCount
     * @paramLabel flags
     * @paramLabel kernValue
     * @paramLabel leftClass
     * @paramLabel rightClass
     * @paramLabel kernIndex
     */
    constructor(glyphCount: Swift.UInt16, kernValueCount: Swift.UInt8, leftClassCount: Swift.UInt8, rightClassCount: Swift.UInt8, flags: Swift.UInt8, kernValue: (Swift.Int16), leftClass: (Swift.UInt8), rightClass: (Swift.UInt8), kernIndex: (Swift.UInt8));
}