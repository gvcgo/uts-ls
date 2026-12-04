import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * An interface you implement that represents an abstract location inside your document’s content.
 */
export interface NSTextLocation<NSTextLocation> extends NSObjectProtocol{
    /**
     * Compares and returns the logical ordering to location.
     * @paramLabel _
     */
    compare<NSTextLocation>(param1: UIKit.NSTextLocation): Foundation.ComparisonResult;
}