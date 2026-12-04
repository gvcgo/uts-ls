import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * An external file that belongs to a record.
 */
export class CKAsset extends ObjectiveC.NSObject{
    /**
     * Creates an asset that references a file.
     * @paramLabel fileURL
     */
    constructor(fileURL: Foundation.URL);
    /**
     * The URL for accessing the asset.
     */
    fileURL: Foundation.URL
}