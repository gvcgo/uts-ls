export * from "./Code"

import * as Swift from 'Swift';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

export class CXErrorCodeRequestTransactionError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for call request transaction errors.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The app doesn’t have the entitlement to perform the actions in the requested transaction.
     */
    static unentitled: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The controller can’t find a call provider to perform the actions in the requested transaction.
     */
    static unknownCallProvider: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The requested transaction doesn’t contain any actions.
     */
    static emptyTransaction: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The requested transaction contains call actions that reference an unknown UUID.
     */
    static unknownCallUUID: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The requested transaction contains call actions that reference a UUID that already exists.
     */
    static callUUIDAlreadyExists: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * The requested transaction contains an invalid action.
     */
    static invalidAction: CallKit.CXErrorCodeRequestTransactionError.Code
    /**
     * Performing the requested transaction exceeds the maximum number of call groups for the provider.
     */
    static maximumCallGroupsReached: CallKit.CXErrorCodeRequestTransactionError.Code
}