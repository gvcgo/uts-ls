import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * The abstract base class for operations that act upon databases in CloudKit.
 */
export class CKDatabaseOperation extends CloudKit.CKOperation{
    /**
     * The database that the operation uses.
     */
    database: CloudKit.CKDatabase
    constructor();
}