import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntDescriptorHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel descriptorCount
     * @paramLabel descriptor
     */
    constructor(version: Swift.Int32, descriptorCount: Swift.Int32, descriptor: (CoreText.sfntFontDescriptor));
}