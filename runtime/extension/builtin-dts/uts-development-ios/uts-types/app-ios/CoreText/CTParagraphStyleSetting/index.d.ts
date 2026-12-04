import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * This structure is used to alter the paragraph style.
 */
export class CTParagraphStyleSetting{
    /**
     * @paramLabel spec
     * @paramLabel valueSize
     * @paramLabel value
     */
    constructor(spec: CoreText.CTParagraphStyleSpecifier, valueSize: Swift.Int, value: Swift.UnsafeRawPointer);
}