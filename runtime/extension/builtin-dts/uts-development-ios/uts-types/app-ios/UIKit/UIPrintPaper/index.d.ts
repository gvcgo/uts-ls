import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The size of paper for a print job and the rectangular area that the content prints within.
 */
export class UIPrintPaper extends ObjectiveC.NSObject{
    /**
     * The print-paper object that UIKit determines to be the best for a print job based on the specified page size and the paper size–imageable area combinations specific to the printer.
     * @paramLabel forPageSize
     * @paramLabel withPapersFrom
     */
    static bestPaper(forPageSize: CoreFoundation.CGSize, withPapersFrom: UIKit.UIPrintPaper[]): UIKit.UIPrintPaper;
    /**
     * The size of the sheet to use for printing.
     */
    paperSize: CoreFoundation.CGSize
    /**
     * The rectangle that represents the portion of the paper that can be imaged upon.
     */
    printableRect: CoreFoundation.CGRect
    constructor();
    /**
     * Deprecated.
     */
    printRect(): CoreFoundation.CGRect;
}