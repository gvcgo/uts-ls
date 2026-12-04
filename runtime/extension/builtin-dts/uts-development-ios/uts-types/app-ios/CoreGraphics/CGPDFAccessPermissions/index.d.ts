import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

export class CGPDFAccessPermissions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static allowsLowQualityPrinting: CoreGraphics.CGPDFAccessPermissions
    static allowsHighQualityPrinting: CoreGraphics.CGPDFAccessPermissions
    static allowsDocumentChanges: CoreGraphics.CGPDFAccessPermissions
    static allowsDocumentAssembly: CoreGraphics.CGPDFAccessPermissions
    static allowsContentCopying: CoreGraphics.CGPDFAccessPermissions
    static allowsContentAccessibility: CoreGraphics.CGPDFAccessPermissions
    static allowsCommenting: CoreGraphics.CGPDFAccessPermissions
    static allowsFormFieldEntry: CoreGraphics.CGPDFAccessPermissions
}