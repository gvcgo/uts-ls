export * from "./Code"

import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';
import * as Foundation from 'Foundation';

/**
 * An error that Core Bluetooth returns during Bluetooth transactions.
 */
export class CBError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: CoreBluetooth.CBError.Code
    /**
     * The specified parameters are invalid.
     */
    static invalidParameters: CoreBluetooth.CBError.Code
    /**
     * The specified attribute handle is invalid.
     */
    static invalidHandle: CoreBluetooth.CBError.Code
    /**
     * The device isn’t currently connected.
     */
    static notConnected: CoreBluetooth.CBError.Code
    /**
     * The device has run out of space to complete the intended operation.
     */
    static outOfSpace: CoreBluetooth.CBError.Code
    /**
     * The error represents a canceled operation.
     */
    static operationCancelled: CoreBluetooth.CBError.Code
    /**
     * The connection timed out.
     */
    static connectionTimeout: CoreBluetooth.CBError.Code
    /**
     * The peripheral disconnected.
     */
    static peripheralDisconnected: CoreBluetooth.CBError.Code
    /**
     * The specified UUID isn’t permitted.
     */
    static uuidNotAllowed: CoreBluetooth.CBError.Code
    /**
     * The peripheral is already advertising.
     */
    static alreadyAdvertising: CoreBluetooth.CBError.Code
    /**
     * The connection failed.
     */
    static connectionFailed: CoreBluetooth.CBError.Code
    /**
     * The device already has the maximum number of connections.
     */
    static connectionLimitReached: CoreBluetooth.CBError.Code
    /**
     * A misspelled version of the unknown device error code.
     */
    static unkownDevice: CoreBluetooth.CBError.Code
    /**
     * The device is unknown.
     */
    static unknownDevice: CoreBluetooth.CBError.Code
    /**
     * The operation isn’t supported.
     */
    static operationNotSupported: CoreBluetooth.CBError.Code
    static peerRemovedPairingInformation: CoreBluetooth.CBError.Code
    static encryptionTimedOut: CoreBluetooth.CBError.Code
    static tooManyLEPairedDevices: CoreBluetooth.CBError.Code
}