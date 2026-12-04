import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An object for sorting records that contain location data.
 */
export class CKLocationSortDescriptor extends Foundation.NSSortDescriptor{
    /**
     * Creates a location sort descriptor from a serialized instance.
     * @paramLabel key
     * @paramLabel relativeLocation
     */
    constructor(key: Swift.String, relativeLocation: CoreLocation.CLLocation);
    /**
     * Creates a location sort descriptor from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The reference location for sorting records.
     */
    relativeLocation: CoreLocation.CLLocation
    /**
     * Creates a location sort descriptor from a serialized instance.
     * @paramLabel key
     * @paramLabel ascending
     */
    constructor(key: Swift.String, ascending: Swift.Bool);
    /**
     * Creates a location sort descriptor from a serialized instance.
     * @paramLabel key
     * @paramLabel ascending
     * @paramLabel selector
     */
    constructor(key: Swift.String, ascending: Swift.Bool, selector: ObjectiveC.Selector);
    /**
     * Creates a location sort descriptor from a serialized instance.
     * @paramLabel key
     * @paramLabel ascending
     * @paramLabel comparator
     */
    constructor(key: Swift.String, ascending: Swift.Bool, comparator: (param0: [any, any])=> Foundation.ComparisonResult);
}