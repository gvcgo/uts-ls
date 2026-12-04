import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * An abstract base class for managing a token’s contents as keychain items.
 */
export class TKTokenKeychainItem extends ObjectiveC.NSObject{
    /**
     * Initializes a token keychain item with the specified object ID.
     * @paramLabel objectID
     */
    constructor(objectID: any);
    /**
     * Returns the object ID used for keychain item identification.
     */
    objectID: any
    /**
     * The user-visible label for the keychain item.
     */
    label: Swift.String
    /**
     * Access constraints for the keychain item, keyed by 
 values wrapped in 
 objects.
     */
    constraints: 
}