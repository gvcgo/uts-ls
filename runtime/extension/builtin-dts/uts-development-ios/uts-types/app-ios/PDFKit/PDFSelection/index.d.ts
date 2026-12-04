import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as PDFKit from 'PDFKit';

/**
 * A 
 object identifies a contiguous or noncontiguous selection of text in a PDF document.
 */
export class PDFSelection extends ObjectiveC.NSObject{
    /**
     * Returns an empty 
 object.
     * @paramLabel document
     */
    constructor(document: PDFKit.PDFDocument);
    /**
     * Returns the array of pages contained in the selection.
     */
    pages: PDFKit.PDFPage[]
    /**
     * Sets the color used for the drawing of a selection in both active and inactive states.
     */
    color: UIKit.UIColor
    /**
     * Returns an 
 object representing the text contained in the selection (may contain linefeed characters).
     */
    string: Swift.String
    /**
     * Returns an 
 object representing the text contained in the selection (may contain linefeed characters). 
     */
    attributedString: Foundation.NSAttributedString
    /**
     * Returns the bounds of the selection on the specified page.
     * @paramLabel for
     */
    bounds(_for: PDFKit.PDFPage): CoreFoundation.CGRect;
    /**
     * @paramLabel on
     */
    numberOfTextRanges(on: PDFKit.PDFPage): Swift.Int;
    /**
     * @paramLabel at
     * @paramLabel on
     */
    range(at: Swift.Int, on: PDFKit.PDFPage): Foundation._NSRange;
    /**
     * Returns an array of selections, one for each line of text covered by the receiver.
     */
    selectionsByLine(): PDFKit.PDFSelection[];
    /**
     * Adds the specified array of selections to the receiving selection.
     * @paramLabel _
     */
    add(param1: PDFKit.PDFSelection): void;
    /**
     * Adds the specified array of selections to the receiving selection.
     * @paramLabel _
     */
    add(param1: PDFKit.PDFSelection[]): void;
    /**
     * Extends the selection from its start toward the beginning of the document.
     * @paramLabel atEnd
     */
    extend(atEnd: Swift.Int): void;
    /**
     * Extends the selection from its start toward the beginning of the document.
     * @paramLabel atStart
     */
    extend(atStart: Swift.Int): void;
    extendForLineBoundaries(): void;
    /**
     * Draws the selection relative to the origin of the specified box in page space.
     * @paramLabel for
     * @paramLabel active
     */
    draw(_for: PDFKit.PDFPage, active: Swift.Bool): void;
    /**
     * Draws the selection relative to the origin of the specified box in page space.
     * @paramLabel for
     * @paramLabel with
     * @paramLabel active
     */
    draw(_for: PDFKit.PDFPage, _with: PDFKit.PDFDisplayBox, active: Swift.Bool): void;
    /**
     * Returns an empty 
 object.
     */
    constructor();
}