import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An interface to the user’s defaults database, where you store key-value pairs persistently across launches of your app.
 */
export class UserDefaults extends ObjectiveC.NSObject{
    /**
     * Returns the shared defaults object.
     */
    static standard: Foundation.UserDefaults
    /**
     * This method has no effect and shouldn't be used.
     */
    static resetStandardUserDefaults(): void;
    /**
     * Creates a user defaults object initialized with the defaults for the specified user account.
     */
    constructor();
    /**
     * Creates a user defaults object initialized with the defaults for the specified user account.
     * @paramLabel suiteName
     */
    constructor(suiteName: Swift.String);
    /**
     * Returns the object associated with the specified key.
     * @paramLabel forKey
     */
    object(forKey: Swift.String): any;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: any, forKey: Swift.String): void;
    /**
     * Removes the value of the specified default key.
     * @paramLabel forKey
     */
    removeObject(forKey: Swift.String): void;
    /**
     * Returns the string associated with the specified key.
     * @paramLabel forKey
     */
    string(forKey: Swift.String): Swift.String;
    /**
     * Returns the array associated with the specified key.
     * @paramLabel forKey
     */
    array(forKey: Swift.String): any[];
    /**
     * Returns the dictionary object associated with the specified key.
     * @paramLabel forKey
     */
    dictionary(forKey: Swift.String): ;
    /**
     * Returns the data object associated with the specified key.
     * @paramLabel forKey
     */
    data(forKey: Swift.String): Foundation.Data;
    /**
     * Returns the array of strings associated with the specified key.
     * @paramLabel forKey
     */
    stringArray(forKey: Swift.String): Swift.String[];
    /**
     * Returns the integer value associated with the specified key.
     * @paramLabel forKey
     */
    integer(forKey: Swift.String): Swift.Int;
    /**
     * Returns the float value associated with the specified key.
     * @paramLabel forKey
     */
    float(forKey: Swift.String): Swift.Float;
    /**
     * Returns the double value associated with the specified key.
     * @paramLabel forKey
     */
    double(forKey: Swift.String): Swift.Double;
    /**
     * Returns the Boolean value associated with the specified key.
     * @paramLabel forKey
     */
    bool(forKey: Swift.String): Swift.Bool;
    /**
     * Returns the URL associated with the specified key.
     * @paramLabel forKey
     */
    url(forKey: Swift.String): Foundation.URL;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Int, forKey: Swift.String): void;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Float, forKey: Swift.String): void;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Double, forKey: Swift.String): void;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Bool, forKey: Swift.String): void;
    /**
     * Sets the value of the specified default key to the specified URL.
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Foundation.URL, forKey: Swift.String): void;
    /**
     * Adds the contents of the specified dictionary to the registration domain.
     * @paramLabel defaults
     */
    register(defaults: ): void;
    /**
     * Inserts the specified domain name into the receiver’s search list.
     * @paramLabel named
     */
    addSuite(named: Swift.String): void;
    /**
     * Removes the specified domain name from the receiver’s search list.
     * @paramLabel named
     */
    removeSuite(named: Swift.String): void;
    /**
     * Returns a dictionary that contains a union of all key-value pairs in the domains in the search list.
     */
    dictionaryRepresentation(): ;
    /**
     * The current volatile domain names.
     */
    volatileDomainNames: Swift.String[]
    /**
     * Returns the dictionary for the specified volatile domain.  
     * @paramLabel forName
     */
    volatileDomain(forName: Swift.String): ;
    /**
     * Sets the dictionary for the specified volatile domain.  
     * @paramLabel _
     * @paramLabel forName
     */
    setVolatileDomain(param1: , forName: Swift.String): void;
    /**
     * Removes the specified volatile domain from the user’s defaults.
     * @paramLabel forName
     */
    removeVolatileDomain(forName: Swift.String): void;
    /**
     * Returns a dictionary representation of the defaults for the specified domain.
     * @paramLabel forName
     */
    persistentDomain(forName: Swift.String): ;
    /**
     * Sets a dictionary for the specified persistent domain.  
     * @paramLabel _
     * @paramLabel forName
     */
    setPersistentDomain(param1: , forName: Swift.String): void;
    /**
     * Removes the contents of the specified persistent domain from the user’s defaults.
     * @paramLabel forName
     */
    removePersistentDomain(forName: Swift.String): void;
    /**
     * Waits for any pending asynchronous updates to the defaults database and returns; this method is unnecessary and shouldn't be used.
     */
    synchronize(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the key in the specified domain is managed by an administrator.
     * @paramLabel forKey
     */
    objectIsForced(forKey: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the key in the specified domain is managed by an administrator.
     * @paramLabel forKey
     * @paramLabel inDomain
     */
    objectIsForced(forKey: Swift.String, inDomain: Swift.String): Swift.Bool;
    /**
     * Posted when more data is stored in user defaults than is allowed. 
     */
    static sizeLimitExceededNotification: Foundation.NSNotification.Name
    /**
     * Posted when a cloud default is set, but no iCloud user is logged in.
     */
    static noCloudAccountNotification: Foundation.NSNotification.Name
    /**
     * Posted when the user changes the primary iCloud account.
     */
    static didChangeCloudAccountsNotification: Foundation.NSNotification.Name
    /**
     * Posted when ubiquitous defaults finish downloading data, either the first time a device is connected to an iCloud account or when a user switches their primary iCloud account.
     */
    static completedInitialCloudSyncNotification: Foundation.NSNotification.Name
    /**
     * Posted when user defaults are changed within the current process.
     */
    static didChangeNotification: Foundation.NSNotification.Name
    /**
     * The domain consisting of defaults meant to be seen by all applications.
     */
    static globalDomain: Swift.String
    /**
     * The domain consisting of defaults parsed from the application’s arguments. These are one or more pairs of the form
 included in the command-line invocation of the application. 
     */
    static argumentDomain: Swift.String
    /**
     * The domain consisting of a set of temporary defaults whose values can be set by the application to ensure that searches will always be successful.
     */
    static registrationDomain: Swift.String
}