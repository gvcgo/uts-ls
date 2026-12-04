import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * The object that fetches and saves contacts, groups, and containers from the user's Contacts database.
 */
export class CNContactStore extends ObjectiveC.NSObject{
    /**
     * Returns the current authorization status to access the contact data.
     * @paramLabel for
     */
    static authorizationStatus(_for: Contacts.CNEntityType): Contacts.CNAuthorizationStatus;
    /**
     * Requests access to the user's contacts.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    requestAccess(_for: Contacts.CNEntityType, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Requests access to the user's contacts.
     * @paramLabel for
     */
    requestAccess(_for: Contacts.CNEntityType): Swift.Bool;
    /**
     * Fetches all unified contacts matching the specified predicate.
     * @paramLabel matching
     * @paramLabel keysToFetch
     */
    unifiedContacts(matching: Foundation.NSPredicate, keysToFetch: Contacts.CNKeyDescriptor[]): Contacts.CNContact[];
    /**
     * Fetches a unified contact for the specified contact identifier.
     * @paramLabel withIdentifier
     * @paramLabel keysToFetch
     */
    unifiedContact(withIdentifier: Swift.String, keysToFetch: Contacts.CNKeyDescriptor[]): Contacts.CNContact;
    /**
     * Returns a Boolean value that indicates whether the enumeration of all contacts matching a contact fetch request executes successfully.
     * @paramLabel with
     * @paramLabel usingBlock
     */
    enumerateContacts(_with: Contacts.CNContactFetchRequest, usingBlock: (param0: [Contacts.CNContact, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Fetches all groups matching the specified predicate.
     * @paramLabel matching
     */
    groups(matching: Foundation.NSPredicate): Contacts.CNGroup[];
    /**
     * Fetches all containers matching the specified predicate.
     * @paramLabel matching
     */
    containers(matching: Foundation.NSPredicate): Contacts.CNContainer[];
    /**
     * Executes a save request and returns success or failure.
     * @paramLabel _
     */
    execute(param1: Contacts.CNSaveRequest): void;
    /**
     * The current history token.
     */
    currentHistoryToken: Foundation.Data
    /**
     * Returns the identifier of the default container.
     */
    defaultContainerIdentifier(): Swift.String;
    constructor();
}