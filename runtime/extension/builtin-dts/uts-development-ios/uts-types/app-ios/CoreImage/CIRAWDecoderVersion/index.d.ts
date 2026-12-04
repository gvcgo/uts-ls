import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIRAWDecoderVersion{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static none: CoreImage.CIRAWDecoderVersion
    static version8: CoreImage.CIRAWDecoderVersion
    static version8DNG: CoreImage.CIRAWDecoderVersion
    static version7: CoreImage.CIRAWDecoderVersion
    static version7DNG: CoreImage.CIRAWDecoderVersion
    static version6: CoreImage.CIRAWDecoderVersion
    static version6DNG: CoreImage.CIRAWDecoderVersion
}