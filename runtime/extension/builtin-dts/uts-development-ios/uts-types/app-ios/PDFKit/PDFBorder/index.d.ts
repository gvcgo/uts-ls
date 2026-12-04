import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as PDFKit from 'PDFKit';

/**
 * An optional border for an annotation that lies completely within the annotation rectangle.
 */
export class PDFBorder extends ObjectiveC.NSObject{
    /**
     * Sets the border style.
     */
    style: PDFKit.PDFBorderStyle
    /**
     * Sets the line width (in points) for the border.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * Gets the dash pattern for the border as an array of NSNumber objects.
     */
    dashPattern: any[]
    /**
     * A dictionary that contains a deep copy of all border properties.
     */
    borderKeyValues: 
    /**
     * Draws the border.
     * @paramLabel in
     */
    draw(_in: CoreFoundation.CGRect): void;
    constructor();
}