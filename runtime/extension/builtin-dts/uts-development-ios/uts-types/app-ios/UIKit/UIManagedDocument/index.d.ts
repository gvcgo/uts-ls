import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A managed document object that integrates with Core Data.
 */
export class UIManagedDocument extends UIKit.UIDocument{
    /**
     * Returns the name for the persistent store file inside the document’s file package.
     */
    static persistentStoreName: Swift.String
    /**
     * Options used when creating the document’s persistent store.
     */
    persistentStoreOptions: 
    /**
     * A model configuration name to be passed when configuring the persistent store.
     */
    modelConfiguration: Swift.String
    /**
     * Creates or loads the document’s persistent store.
     * @paramLabel for
     * @paramLabel ofType
     * @paramLabel modelConfiguration
     * @paramLabel storeOptions
     */
    configurePersistentStoreCoordinator(_for: Foundation.URL, ofType: Swift.String, modelConfiguration: Swift.String, storeOptions: ): void;
    /**
     * Returns the Core Data store type for a given document file type.
     * @paramLabel forFileType
     */
    persistentStoreType(forFileType: Swift.String): Swift.String;
    /**
     * Handles reading non-Core Data content in the additional content directory in the document’s file package.
     * @paramLabel from
     */
    readAdditionalContent(from: Foundation.URL): void;
    /**
     * Handles writing non-Core Data content to the additional content directory in the document’s file package.
     * @paramLabel for
     */
    additionalContent(_for: Foundation.URL): any;
    /**
     * Handles writing non-Core Data content to the document’s file package.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel originalContentsURL
     */
    writeAdditionalContent(param1: any, to: Foundation.URL, originalContentsURL: Foundation.URL): void;
    /**
     * @paramLabel fileURL
     */
    constructor(fileURL: Foundation.URL);
    constructor();
}