import * as CloudKit from 'CloudKit';
import * as Swift from 'Swift';

/**
 * An iterator of the record’s key-value pairs.
 */
export class CKRecordKeyValueIterator{
    /**
     * Advances the iterator and returns the next key-value pair from the record.
     */
    next(): [Swift.String, CloudKit.CKRecordValueProtocol];
}