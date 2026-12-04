import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';

export class objc_method_description{
    constructor();
    /**
     * @paramLabel name
     * @paramLabel types
     */
    constructor(name: ObjectiveC.Selector, types: Swift.UnsafeMutablePointer<Swift.Int8>);
}