import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The 
 class represents a collection of grouped attribute results returned by an 
 object.
 */
export class NSMetadataQueryResultGroup extends ObjectiveC.NSObject{
    /**
     * The result group’s attribute name.
     */
    attribute: Swift.String
    /**
     * The result group’s value.
     */
    value: any
    /**
     * An array containing the result group’s subgroups.
     */
    subgroups: Foundation.NSMetadataQueryResultGroup[]
    /**
     * The number of results returned by the result group.
     */
    resultCount: Swift.Int
    /**
     * Returns the query result at a specific index.
     * @paramLabel at
     */
    result(at: Swift.Int): any;
    /**
     * An array containing the result group’s result objects.
     */
    results: any[]
    constructor();
}