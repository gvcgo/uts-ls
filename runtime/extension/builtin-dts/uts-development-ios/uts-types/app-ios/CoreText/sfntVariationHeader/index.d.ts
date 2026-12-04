import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntVariationHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel offsetToData
     * @paramLabel countSizePairs
     * @paramLabel axisCount
     * @paramLabel axisSize
     * @paramLabel instanceCount
     * @paramLabel instanceSize
     * @paramLabel axis
     * @paramLabel instance
     */
    constructor(version: Swift.Int32, offsetToData: Swift.UInt16, countSizePairs: Swift.UInt16, axisCount: Swift.UInt16, axisSize: Swift.UInt16, instanceCount: Swift.UInt16, instanceSize: Swift.UInt16, axis: (CoreText.sfntVariationAxis), instance: (CoreText.sfntInstance));
}