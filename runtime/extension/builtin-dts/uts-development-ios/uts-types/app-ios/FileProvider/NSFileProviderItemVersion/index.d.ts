import * as ObjectiveC from 'ObjectiveC';
import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * The version of the item’s content and its metadata.
 */
export class NSFileProviderItemVersion extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating that this version predates the version returned by the file provider extension.
     */
    static beforeFirstSyncComponent: Foundation.Data
    /**
     * Creates a new version object.
     * @paramLabel contentVersion
     * @paramLabel metadataVersion
     */
    constructor(contentVersion: Foundation.Data, metadataVersion: Foundation.Data);
    /**
     * An opaque object used to track versions of the item’s content.
     */
    contentVersion: Foundation.Data
    /**
     * An opaque object used to track versions of the item’s metadata.
     */
    metadataVersion: Foundation.Data
    /**
     * Creates a new version object.
     */
    constructor();
}