export * from "./WordMatchMethod"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object containing the configurable options for a text search.
 */
export class UITextSearchOptions extends ObjectiveC.NSObject{
    /**
     * The method to use when searching text for matches to words.
     */
    wordMatchMethod: UIKit.UITextSearchOptions.WordMatchMethod
    /**
     * The options to use in comparisons when searching text for matches to a string.
     */
    stringCompareOptions: Foundation.NSString.CompareOptions
    constructor();
}