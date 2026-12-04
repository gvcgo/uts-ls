export * from "./EnabledStatus"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CallKit from 'CallKit';

/**
 * The programmatic interface to an object that manages a Call Directory app extension.
 */
export class CXCallDirectoryManager extends ObjectiveC.NSObject{
    /**
     * Returns the shared call directory manager instance for the app.
     */
    static sharedInstance: CallKit.CXCallDirectoryManager
    /**
     * Asynchronously reloads the extension with the specified identifier.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    reloadExtension(withIdentifier: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Asynchronously reloads the extension with the specified identifier.
     * @paramLabel withIdentifier
     */
    reloadExtension(withIdentifier: Swift.String): void;
    /**
     * Asynchronously returns the enabled status of the extension with the specified identifier.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    getEnabledStatusForExtension(withIdentifier: Swift.String, completionHandler: (param0: [CallKit.CXCallDirectoryManager.EnabledStatus, Error])=> void): void;
    /**
     * @paramLabel withIdentifier
     */
    enabledStatusForExtension(withIdentifier: Swift.String): CallKit.CXCallDirectoryManager.EnabledStatus;
    /**
     * Opens the iOS Settings app and shows the Call Blocking & Identification settings.
     * @paramLabel completionHandler
     */
    openSettings(completionHandler: (param0: (Error))=> void): void;
    /**
     * Opens the iOS Settings app and shows the Call Blocking & Identification settings.
     */
    openSettings(): void;
    constructor();
}