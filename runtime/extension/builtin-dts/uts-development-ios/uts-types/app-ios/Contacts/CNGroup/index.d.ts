import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable object that represents a group of contacts. 
 */
export class CNGroup extends ObjectiveC.NSObject{
    /**
     * The unique identifier for a group on the device.
     */
    identifier: Swift.String
    /**
     * The name of the group.
     */
    name: Swift.String
    constructor();
    /**
     * Returns a predicate to find groups with the specified identifiers.
     * @paramLabel withIdentifiers
     */
    static predicateForGroups(withIdentifiers: Swift.String[]): Foundation.NSPredicate;
    /**
     * Returns a predicate to find groups in the specified container.
     * @paramLabel withIdentifier
     */
    static predicateForGroupsInContainer(withIdentifier: Swift.String): Foundation.NSPredicate;
}