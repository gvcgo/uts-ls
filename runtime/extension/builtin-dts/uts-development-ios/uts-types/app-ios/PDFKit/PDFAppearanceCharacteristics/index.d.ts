import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as PDFKit from 'PDFKit';

/**
 * An object that represents appearance characteristics of a widget annotation.
 */
export class PDFAppearanceCharacteristics extends ObjectiveC.NSObject{
    /**
     * The type of button widget annotation.
     */
    controlType: PDFKit.PDFWidgetControlType
    /**
     * The background color of the widget annotation.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The border color of the widget annotation.
     */
    borderColor: UIKit.UIColor
    /**
     * The number of degrees, in multiples of 90, that the widget annotation rotates counterclockwise relative to the page.
     */
    rotation: Swift.Int
    /**
     * The text that the button widget annotation displays when the user isn’t interacting with it.
     */
    caption: Swift.String
    /**
     * The text that the widget annotation displays when the user hovers the pointer over it.
     */
    rolloverCaption: Swift.String
    /**
     * The text that the button widget annotation displays when the user holds down on it.
     */
    downCaption: Swift.String
    /**
     * A dictionary that contains a deep copy of the appearance characteristic key-value pairs.
     */
    appearanceCharacteristicsKeyValues: 
    constructor();
}