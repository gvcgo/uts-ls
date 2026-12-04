import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A value transformer that converts data to and from classes that support secure coding.
 */
export class NSSecureUnarchiveFromDataTransformer extends Foundation.ValueTransformer{
    /**
     * A list of allowed classes the top-level object in an archive must conform to, for encoding and decoding.
     */
    static allowedTopLevelClasses: Swift.AnyObject.Type[]
    constructor();
}