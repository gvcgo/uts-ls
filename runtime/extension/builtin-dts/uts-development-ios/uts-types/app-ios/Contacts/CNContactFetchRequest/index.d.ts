import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';

/**
 * An object that defines the options to use when fetching contacts. 
 */
export class CNContactFetchRequest extends Contacts.CNFetchRequest{
    /**
     * Creates a fetch request for the specified keys.
     * @paramLabel keysToFetch
     */
    constructor(keysToFetch: Contacts.CNKeyDescriptor[]);
    /**
     * The predicate to match contacts against.
     */
    predicate: Foundation.NSPredicate
    /**
     * The properties to fetch in the returned contacts.
     */
    keysToFetch: Contacts.CNKeyDescriptor[]
    /**
     * A Boolean value that indicates whether to return mutable contacts.
     */
    mutableObjects: Swift.Bool
    /**
     * A Boolean value that indicates whether to return linked contacts as unified contacts.
     */
    unifyResults: Swift.Bool
    /**
     * The sort order for contacts.
     */
    sortOrder: Contacts.CNContactSortOrder
}