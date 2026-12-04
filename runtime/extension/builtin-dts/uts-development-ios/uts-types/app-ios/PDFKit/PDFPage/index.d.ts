export * from "./ImageInitializationOption"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as PDFKit from 'PDFKit';

/**
 * 
, a subclass of 
, defines methods used to render PDF pages and work with annotations, text, and selections.
 */
export class PDFPage extends ObjectiveC.NSObject{
    /**
     * Creates a new 
 object and initializes it with the specified 
 object.
     */
    constructor();
    /**
     * Creates a new 
 object and initializes it with the specified 
 object.
     * @paramLabel image
     * @paramLabel options
     */
    constructor(image: UIKit.UIImage, options: );
    /**
     * Creates a new 
 object and initializes it with the specified 
 object.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
    /**
     * Returns the 
 object with which the page is associated.
     */
    document: PDFKit.PDFDocument
    pageRef: CoreGraphics.CGPDFPage
    /**
     * Returns the label for the page.
     */
    label: Swift.String
    /**
     * Returns the bounds for the specified PDF display box.
     * @paramLabel for
     */
    bounds(_for: PDFKit.PDFDisplayBox): CoreFoundation.CGRect;
    /**
     * Sets the bounds for the specified box.
     * @paramLabel _
     * @paramLabel for
     */
    setBounds(param1: CoreFoundation.CGRect, _for: PDFKit.PDFDisplayBox): void;
    /**
     * Sets the rotation angle for the page in degrees.
     */
    rotation: Swift.Int
    /**
     * Returns an array containing the page’s annotations.
     */
    annotations: PDFKit.PDFAnnotation[]
    /**
     * Returns a Boolean value indicating whether annotations are displayed for the page.
     */
    displaysAnnotations: Swift.Bool
    /**
     * Adds the specified annotation object to the page.
     * @paramLabel _
     */
    addAnnotation(param1: PDFKit.PDFAnnotation): void;
    /**
     * Removes the specified annotation from the page.
     * @paramLabel _
     */
    removeAnnotation(param1: PDFKit.PDFAnnotation): void;
    /**
     * Returns the annotation, if there is one, at the specified point.
     * @paramLabel at
     */
    annotation(at: CoreFoundation.CGPoint): PDFKit.PDFAnnotation;
    /**
     * @paramLabel for
     */
    transform(_for: PDFKit.PDFDisplayBox): CoreFoundation.CGAffineTransform;
    /**
     * Draws the page within the specified box.
     * @paramLabel with
     * @paramLabel to
     */
    draw(_with: PDFKit.PDFDisplayBox, to: CoreGraphics.CGContext): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    transform(param1: CoreGraphics.CGContext, _for: PDFKit.PDFDisplayBox): void;
    /**
     * @paramLabel of
     * @paramLabel for
     */
    thumbnail(of: CoreFoundation.CGSize, _for: PDFKit.PDFDisplayBox): UIKit.UIImage;
    /**
     * Returns the number of characters on the page, including whitespace characters.
     */
    numberOfCharacters: Swift.Int
    /**
     * Returns an 
 object representing the text on the page.
     */
    string: Swift.String
    /**
     * Returns an 
 object representing the text on the page. 
     */
    attributedString: Foundation.NSAttributedString
    /**
     * Returns the bounds, in page space, of the character at the specified index.
     * @paramLabel at
     */
    characterBounds(at: Swift.Int): CoreFoundation.CGRect;
    /**
     * Returns the character index value for the specified point in page space.
     * @paramLabel at
     */
    characterIndex(at: CoreFoundation.CGPoint): Swift.Int;
    /**
     * Returns the text contained within the specified range.
     * @paramLabel for
     */
    selection(_for: CoreFoundation.CGRect): PDFKit.PDFSelection;
    /**
     * Returns the whole word that includes the specified point.
     * @paramLabel at
     */
    selectionForWord(at: CoreFoundation.CGPoint): PDFKit.PDFSelection;
    /**
     * Returns the whole line of text that includes the specified point.
     * @paramLabel at
     */
    selectionForLine(at: CoreFoundation.CGPoint): PDFKit.PDFSelection;
    /**
     * Returns the text contained within the specified range.
     * @paramLabel from
     * @paramLabel to
     */
    selection(from: CoreFoundation.CGPoint, to: CoreFoundation.CGPoint): PDFKit.PDFSelection;
    /**
     * Returns the text contained within the specified range.
     * @paramLabel for
     */
    selection(_for: Foundation._NSRange): PDFKit.PDFSelection;
    /**
     * Returns the PDF data (that is, a PDF document) representing this page. This method does not preserve external page links. 
     */
    dataRepresentation: Foundation.Data
}