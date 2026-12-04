import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * Constants that specify the reason the managed object may need to reinitialize its values. 
 */
export class NSSnapshotEventType{
    /**
     * Creates a snapshot event using a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Specifies a change due to undo from insertion.
     */
    static undoInsertion: CoreData.NSSnapshotEventType
    /**
     * Specifies a change due to undo from deletion.
     */
    static undoDeletion: CoreData.NSSnapshotEventType
    /**
     * Specifies a change due to a property-level undo.
     */
    static undoUpdate: CoreData.NSSnapshotEventType
    /**
     * Specifies a change due to the managed object context being rolled back.
     */
    static rollback: CoreData.NSSnapshotEventType
    /**
     * Specifies a change due to the managed object being refreshed.
     */
    static refresh: CoreData.NSSnapshotEventType
    /**
     * Specifies a change due to conflict resolution during a save operation.
     */
    static mergePolicy: CoreData.NSSnapshotEventType
}