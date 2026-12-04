export * from "./Code"

import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';
import * as Foundation from 'Foundation';

/**
 * An error that Core Bluetooth returns while using Attribute Protocol (ATT).
 */
export class CBATTError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain of Core Bluetooth errors.
     */
    static errorDomain: Swift.String
    /**
     * The ATT command or request successfully completed.
     */
    static success: CoreBluetooth.CBATTError.Code
    /**
     * The attribute handle is invalid on this peripheral.
     */
    static invalidHandle: CoreBluetooth.CBATTError.Code
    /**
     * The permissions prohibit reading the attribute’s value.
     */
    static readNotPermitted: CoreBluetooth.CBATTError.Code
    /**
     * The permissions prohibit writing the attribute’s value.
     */
    static writeNotPermitted: CoreBluetooth.CBATTError.Code
    /**
     * The attribute Protocol Data Unit (PDU) is invalid.
     */
    static invalidPdu: CoreBluetooth.CBATTError.Code
    /**
     * Reading or writing the attribute’s value failed for lack of authentication.
     */
    static insufficientAuthentication: CoreBluetooth.CBATTError.Code
    /**
     * The attribute server doesn’t support the request received from the client.
     */
    static requestNotSupported: CoreBluetooth.CBATTError.Code
    /**
     * The specified offset value was past the end of the attribute’s value.
     */
    static invalidOffset: CoreBluetooth.CBATTError.Code
    /**
     * Reading or writing the attribute’s value failed for lack of authorization.
     */
    static insufficientAuthorization: CoreBluetooth.CBATTError.Code
    /**
     * The prepare queue is full, as a result of there being too many write requests in the queue.
     */
    static prepareQueueFull: CoreBluetooth.CBATTError.Code
    /**
     * The attribute wasn’t found within the specified attribute handle range.
     */
    static attributeNotFound: CoreBluetooth.CBATTError.Code
    /**
     * The ATT read blob request can’t read or write the attribute.
     */
    static attributeNotLong: CoreBluetooth.CBATTError.Code
    /**
     * The encryption key size used for encrypting this link is insufficient.
     */
    static insufficientEncryptionKeySize: CoreBluetooth.CBATTError.Code
    /**
     * The length of the attribute’s value is invalid for the intended operation.
     */
    static invalidAttributeValueLength: CoreBluetooth.CBATTError.Code
    /**
     * The ATT request encountered an unlikely error and wasn’t completed.
     */
    static unlikelyError: CoreBluetooth.CBATTError.Code
    /**
     * Reading or writing the attribute’s value failed for lack of encryption.
     */
    static insufficientEncryption: CoreBluetooth.CBATTError.Code
    /**
     * The attribute type isn’t a supported grouping attribute as defined by a higher-layer specification.
     */
    static unsupportedGroupType: CoreBluetooth.CBATTError.Code
    /**
     * Resources are insufficient to complete the ATT request.
     */
    static insufficientResources: CoreBluetooth.CBATTError.Code
}