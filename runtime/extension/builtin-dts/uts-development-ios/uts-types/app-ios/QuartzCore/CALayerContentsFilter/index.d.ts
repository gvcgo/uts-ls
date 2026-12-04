import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CALayerContentsFilter{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Nearest neighbor interpolation filter.
     */
    static nearest: QuartzCore.CALayerContentsFilter
    /**
     * Linear interpolation filter.
     */
    static linear: QuartzCore.CALayerContentsFilter
    /**
     * Trilinear minification filter. Enables mipmap generation. Some renderers may ignore this, or impose additional restrictions, such as source images requiring power-of-two dimensions.
     */
    static trilinear: QuartzCore.CALayerContentsFilter
}