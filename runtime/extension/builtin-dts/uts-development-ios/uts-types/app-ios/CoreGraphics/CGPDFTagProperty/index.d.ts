import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

export class CGPDFTagProperty{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static actualText: CoreGraphics.CGPDFTagProperty
    static alternativeText: CoreGraphics.CGPDFTagProperty
    static titleText: CoreGraphics.CGPDFTagProperty
    static languageText: CoreGraphics.CGPDFTagProperty
}