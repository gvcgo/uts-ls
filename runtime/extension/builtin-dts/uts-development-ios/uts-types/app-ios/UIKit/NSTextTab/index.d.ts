export * from "./OptionKey"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A tab in a paragraph.
 */
export class NSTextTab extends ObjectiveC.NSObject{
    /**
     * Returns the column terminators for the specified locale.
     * @paramLabel for
     */
    static columnTerminators(_for: Foundation.Locale): Foundation.CharacterSet;
    /**
     * Initializes a text tab with the specified text alignment, location, and options. 
     * @paramLabel textAlignment
     * @paramLabel location
     * @paramLabel options
     */
    constructor(textAlignment: UIKit.NSTextAlignment, location: CoreGraphics.CGFloat, options: );
    /**
     * The text alignment of the text tab.
     */
    alignment: UIKit.NSTextAlignment
    /**
     * The text tab’s ruler location relative to the back margin.
     */
    location: CoreGraphics.CGFloat
    /**
     * The dictionary of attributes for the text tab.
     */
    options: 
    /**
     * Initializes a text tab with the specified text alignment, location, and options. 
     */
    constructor();
}