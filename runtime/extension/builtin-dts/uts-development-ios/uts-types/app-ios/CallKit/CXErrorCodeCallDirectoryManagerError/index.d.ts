export * from "./Code"

import * as Swift from 'Swift';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * Errors when interacting with a call directory manager.
 */
export class CXErrorCodeCallDirectoryManagerError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for call manager errors.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * The call directory manager can’t find a corresponding app extension.
     */
    static noExtensionFound: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * The system interrupted the call directory manager while loading the app extension.
     */
    static loadingInterrupted: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * The entries in the call directory are out of order.
     */
    static entriesOutOfOrder: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * There are duplicate entries in the call directory.
     */
    static duplicateEntries: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * There are too many entries in the call directory.
     */
    static maximumEntriesExceeded: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * The call directory extension isn’t in an enabled state.
     */
    static extensionDisabled: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * The call directory manager is loading the app extension.
     */
    static currentlyLoading: CallKit.CXErrorCodeCallDirectoryManagerError.Code
    /**
     * A request occurred before confirming incremental loading.
     */
    static unexpectedIncrementalRemoval: CallKit.CXErrorCodeCallDirectoryManagerError.Code
}