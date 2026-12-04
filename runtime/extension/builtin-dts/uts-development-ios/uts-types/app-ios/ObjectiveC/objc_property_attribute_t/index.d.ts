import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';

export class objc_property_attribute_t{
    /**
     * @paramLabel name
     * @paramLabel value
     */
    constructor(name: Swift.UnsafePointer<Swift.Int8>, value: Swift.UnsafePointer<Swift.Int8>);
}