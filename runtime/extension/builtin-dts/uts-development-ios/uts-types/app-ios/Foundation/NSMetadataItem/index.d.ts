import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The metadata associated with a file.
 */
export class NSMetadataItem extends ObjectiveC.NSObject{
    /**
     * Returns the receiver’s metadata attribute name specified by a given key.
     * @paramLabel forAttribute
     */
    value(forAttribute: Swift.String): any;
    /**
     * Returns a dictionary containing the key-value pairs for the attribute names specified by a given array of keys.
     * @paramLabel forAttributes
     */
    values(forAttributes: Swift.String[]): ;
    /**
     * An array containing the attribute keys for the metadata item’s values.
     */
    attributes: Swift.String[]
    /**
     * Initializes a metadata item with a given URL.
     */
    constructor();
}