import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The 
 class represents attribute-value tuples, which are objects that contain the attribute name and value of a metadata attribute.
 */
export class NSMetadataQueryAttributeValueTuple extends ObjectiveC.NSObject{
    /**
     * The attribute name for the tuple’s value.
     */
    attribute: Swift.String
    /**
     * The value of the tuple’s attribute.
     */
    value: any
    /**
     * The number of instances of the value for the tuple’s attribute.
     */
    count: Swift.Int
    constructor();
}