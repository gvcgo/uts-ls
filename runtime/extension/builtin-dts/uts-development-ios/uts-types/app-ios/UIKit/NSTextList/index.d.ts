export * from "./MarkerFormat"
export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class NSTextList extends ObjectiveC.NSObject{
    /**
     * @paramLabel markerFormat
     * @paramLabel options
     * @paramLabel startingItemNumber
     */
    constructor(markerFormat: UIKit.NSTextList.MarkerFormat, options: UIKit.NSTextList.Options, startingItemNumber: Swift.Int);
    /**
     * @paramLabel markerFormat
     * @paramLabel options
     */
    constructor(markerFormat: UIKit.NSTextList.MarkerFormat, options: Swift.Int);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    markerFormat: UIKit.NSTextList.MarkerFormat
    listOptions: UIKit.NSTextList.Options
    startingItemNumber: Swift.Int
    isOrdered: Swift.Bool
    /**
     * @paramLabel forItemNumber
     */
    marker(forItemNumber: Swift.Int): Swift.String;
    constructor();
}