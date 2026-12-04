import * as ObjectiveC from 'ObjectiveC';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

/**
 * An immutable object that represents one of the user's social profiles.
 */
export class CNSocialProfile extends ObjectiveC.NSObject{
    /**
     * The URL associated with the social profile.
     */
    urlString: Swift.String
    /**
     * The user name for the social profile.
     */
    username: Swift.String
    /**
     * The service’s user identifier associated with the social profile.
     */
    userIdentifier: Swift.String
    /**
     * The social profile’s service name.
     */
    service: Swift.String
    /**
     * Initializes a new social profile object with the specified URL.
     * @paramLabel urlString
     * @paramLabel username
     * @paramLabel userIdentifier
     * @paramLabel service
     */
    constructor(urlString: Swift.String, username: Swift.String, userIdentifier: Swift.String, service: Swift.String);
    /**
     * Returns the localized name of the specified service.
     * @paramLabel forKey
     */
    static localizedString(forKey: Swift.String): Swift.String;
    /**
     * Returns the localized name of the specified service.
     * @paramLabel forService
     */
    static localizedString(forService: Swift.String): Swift.String;
    /**
     * Initializes a new social profile object with the specified URL.
     */
    constructor();
}