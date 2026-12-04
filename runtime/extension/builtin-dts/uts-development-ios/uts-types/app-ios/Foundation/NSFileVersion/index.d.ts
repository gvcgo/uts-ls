export * from "./ReplacingOptions"
export * from "./AddingOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A snapshot of a file at a specific point in time.
 */
export class NSFileVersion extends ObjectiveC.NSObject{
    /**
     * Returns the most recent version object for the file at the specified URL.
     * @paramLabel at
     */
    static currentVersionOfItem(at: Foundation.URL): Foundation.NSFileVersion;
    /**
     * Returns all versions of the specified file except the current version. 
     * @paramLabel at
     */
    static otherVersionsOfItem(at: Foundation.URL): Foundation.NSFileVersion[];
    /**
     * Returns an array of version objects that are currently in conflict for the specified URL.
     * @paramLabel at
     */
    static unresolvedConflictVersionsOfItem(at: Foundation.URL): Foundation.NSFileVersion[];
    /**
     * @paramLabel at
     * @paramLabel completionHandler
     */
    static getNonlocalVersionsOfItem(at: Foundation.URL, completionHandler: (param0: [Foundation.NSFileVersion[], Error])=> void): void;
    /**
     * @paramLabel at
     */
    static nonlocalVersionsOfItem(at: Foundation.URL): Foundation.NSFileVersion[];
    /**
     * Returns the version of the file that has the specified persistent ID.
     * @paramLabel itemAt
     * @paramLabel forPersistentIdentifier
     */
    static version(itemAt: Foundation.URL, forPersistentIdentifier: any): Foundation.NSFileVersion;
    /**
     * The URL identifying the location of the file associated with the file version object.
     */
    url: Foundation.URL
    /**
     * The string containing the user-presentable name of the file version.
     */
    localizedName: Swift.String
    /**
     * The user-presentable name of the computer on which the revision was saved.
     */
    localizedNameOfSavingComputer: Swift.String
    originatorNameComponents: Foundation.PersonNameComponents
    /**
     * The modification date of the version.
     */
    modificationDate: Foundation.Date
    /**
     * The identifier for this version of the file. 
     */
    persistentIdentifier: Foundation.NSCoding
    /**
     * A Boolean value indicating whether the contents of the version are in conflict with the contents of another version.
     */
    isConflict: Swift.Bool
    /**
     * A Boolean value that indicates the version object is not in conflict (
) or is in conflict (
).
     */
    isResolved: Swift.Bool
    hasLocalContents: Swift.Bool
    hasThumbnail: Swift.Bool
    /**
     * Replace the contents of the specified file with the contents of the current version’s file. 
     * @paramLabel at
     * @paramLabel options
     */
    replaceItem(at: Foundation.URL, options: Foundation.NSFileVersion.ReplacingOptions): Foundation.URL;
    /**
     * Remove this version object and its associated file from the version store. 
     */
    remove(): void;
    /**
     * Removes all versions of a file, except the current one, from the version store.
     * @paramLabel at
     */
    static removeOtherVersionsOfItem(at: Foundation.URL): void;
    constructor();
}