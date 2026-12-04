import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable object that represents a collection of contacts.
 */
export class CNContainer extends ObjectiveC.NSObject{
    /**
     * The unique identifier for a contacts container on the device.
     */
    identifier: Swift.String
    /**
     * The name of the container.
     */
    name: Swift.String
    /**
     * The type of the container.
     */
    type: Contacts.CNContainerType
    constructor();
    /**
     * Returns a predicate to find the containers with the specified identifiers.
     * @paramLabel withIdentifiers
     */
    static predicateForContainers(withIdentifiers: Swift.String[]): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the container of the specified contact.
     * @paramLabel withIdentifier
     */
    static predicateForContainerOfContact(withIdentifier: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate to find the container of the specified group.
     * @paramLabel withIdentifier
     */
    static predicateForContainerOfGroup(withIdentifier: Swift.String): Foundation.NSPredicate;
}