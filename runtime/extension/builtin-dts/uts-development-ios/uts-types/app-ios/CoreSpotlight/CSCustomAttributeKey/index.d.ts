import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * A key associated with a custom attribute for a searchable item.
 */
export class CSCustomAttributeKey extends ObjectiveC.NSObject{
    /**
     * Returns a new custom attribute key with the specified name and properties.
     * @paramLabel keyName
     */
    constructor(keyName: Swift.String);
    /**
     * Returns a new custom attribute key with the specified name and properties.
     * @paramLabel keyName
     * @paramLabel searchable
     * @paramLabel searchableByDefault
     * @paramLabel unique
     * @paramLabel multiValued
     */
    constructor(keyName: Swift.String, searchable: Swift.Bool, searchableByDefault: Swift.Bool, unique: Swift.Bool, multiValued: Swift.Bool);
    /**
     * The name of the custom attribute key.
     */
    keyName: Swift.String
    /**
     * A Boolean value that indicates if the custom attribute can be specified as a search term. 
     */
    isSearchable: Swift.Bool
    /**
     * A Boolean value that indicates if the custom attribute should be searchable by default. 
     */
    isSearchableByDefault: Swift.Bool
    /**
     * A Boolean value that indicates if duplicate custom attribute values should be treated as the same value to save storage space. 
     */
    isUnique: Swift.Bool
    /**
     * A Boolean value that indicates if the custom attribute is likely to have multiple values, such as arrays, associated with it.
     */
    isMultiValued: Swift.Bool
}