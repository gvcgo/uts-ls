import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable object representing an instant message address for the contact. 
 */
export class CNInstantMessageAddress extends ObjectiveC.NSObject{
    /**
     * The user name for instant message service address.
     */
    username: Swift.String
    /**
     * The name of the instant message address service.
     */
    service: Swift.String
    /**
     * Returns a 
 object initialized with the specified user name and service.
     * @paramLabel username
     * @paramLabel service
     */
    constructor(username: Swift.String, service: Swift.String);
    /**
     * Returns a string containing the localized name of the specified service.
     * @paramLabel forKey
     */
    static localizedString(forKey: Swift.String): Swift.String;
    /**
     * Returns a string containing the localized name of the specified service.
     * @paramLabel forService
     */
    static localizedString(forService: Swift.String): Swift.String;
    /**
     * Returns a 
 object initialized with the specified user name and service.
     */
    constructor();
}