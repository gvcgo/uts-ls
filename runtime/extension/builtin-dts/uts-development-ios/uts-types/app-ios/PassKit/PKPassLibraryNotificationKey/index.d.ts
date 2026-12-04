import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * The user info keys that a pass library notification uses.
 */
export class PKPassLibraryNotificationKey{
    /**
     * Creates a pass library notification key according to the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An array of added passes.
     */
    static addedPassesUserInfoKey: PassKit.PKPassLibraryNotificationKey
    /**
     * An array of replaced passes.
     */
    static replacementPassesUserInfoKey: PassKit.PKPassLibraryNotificationKey
    /**
     * An array of dictionaries that describes the removed passes.
     */
    static removedPassInfosUserInfoKey: PassKit.PKPassLibraryNotificationKey
    /**
     * The pass’s pass type identifier.
     */
    static passTypeIdentifierUserInfoKey: PassKit.PKPassLibraryNotificationKey
    /**
     * The pass’s serial number.
     */
    static serialNumberUserInfoKey: PassKit.PKPassLibraryNotificationKey
    static recoveredPassesUserInfoKey: PassKit.PKPassLibraryNotificationKey
}