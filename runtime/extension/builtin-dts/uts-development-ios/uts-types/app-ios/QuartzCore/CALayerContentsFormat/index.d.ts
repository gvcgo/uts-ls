import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CALayerContentsFormat{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static RGBA8Uint: QuartzCore.CALayerContentsFormat
    static RGBA16Float: QuartzCore.CALayerContentsFormat
    static gray8Uint: QuartzCore.CALayerContentsFormat
}