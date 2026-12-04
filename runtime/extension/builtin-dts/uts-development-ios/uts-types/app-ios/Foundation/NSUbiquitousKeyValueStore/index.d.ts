import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An iCloud-based container of key-value pairs you use to share data among instances of your app running on a user's connected devices.
 */
export class NSUbiquitousKeyValueStore extends ObjectiveC.NSObject{
    /**
     * Returns the shared iCloud key-value store object.
     */
    static default: Foundation.NSUbiquitousKeyValueStore
    /**
     * Returns the object associated with the specified key.
     * @paramLabel forKey
     */
    object(forKey: Swift.String): any;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: any, forKey: Swift.String): void;
    /**
     * Removes the value associated with the specified key from the key-value store.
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
     * Returns the 
 value associated with the specified key.
     * @paramLabel forKey
     */
    longLong(forKey: Swift.String): Swift.Int64;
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
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.String, forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Foundation.Data, forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: any[], forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: , forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Int64, forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Double, forKey: Swift.String): void;
    /**
     * Sets a string object for the specified key in the key-value store. 
     * @paramLabel _
     * @paramLabel forKey
     */
    set(param1: Swift.Bool, forKey: Swift.String): void;
    /**
     * A dictionary containing all of the key-value pairs in the key-value store.
     */
    dictionaryRepresentation: 
    /**
     * Explicitly synchronizes in-memory keys and values with those stored on disk.
     */
    synchronize(): Swift.Bool;
    constructor();
    /**
     * Posted when the value of one or more keys in the local key-value store changed due to incoming data pushed from iCloud.
     */
    static didChangeExternallyNotification: Foundation.NSNotification.Name
}