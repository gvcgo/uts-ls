import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A fully-formed string that completes a partial string. 
 */
export class MKLocalSearchCompletion extends ObjectiveC.NSObject{
    /**
     * The title string associated with the point-of-interest. 
     */
    title: Swift.String
    /**
     * The ranges of characters to highlight in the title string. 
     */
    titleHighlightRanges: Foundation.NSValue[]
    /**
     * The subtitle (if any) associated with the point-of-interest.
     */
    subtitle: Swift.String
    /**
     * The ranges of characters to highlight in the subtitle string.
     */
    subtitleHighlightRanges: Foundation.NSValue[]
    constructor();
}