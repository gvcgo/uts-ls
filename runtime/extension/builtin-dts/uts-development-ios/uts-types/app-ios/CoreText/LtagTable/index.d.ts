import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class LtagTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel flags
     * @paramLabel numTags
     * @paramLabel tagRange
     */
    constructor(version: Swift.UInt32, flags: Swift.UInt32, numTags: Swift.UInt32, tagRange: (CoreText.LtagStringRange));
}