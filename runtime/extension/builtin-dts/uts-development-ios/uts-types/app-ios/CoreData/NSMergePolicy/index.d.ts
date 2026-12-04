import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * A policy object that you use to resolve conflicts between the persistent store and in-memory versions of managed objects.
 */
export class NSMergePolicy extends ObjectiveC.NSObject{
    /**
     * The default merge policy for all managed object contexts.
     */
    static error: CoreData.NSMergePolicy
    /**
     * A merge policy that discards unsaved changes.
     */
    static rollback: CoreData.NSMergePolicy
    /**
     * A merge policy that overwrites the entire stored object.
     */
    static overwrite: CoreData.NSMergePolicy
    /**
     * A property-based merge policy that applies in-memory changes.
     */
    static mergeByPropertyObjectTrump: CoreData.NSMergePolicy
    /**
     * A property-based merge policy that applies external changes.
     */
    static mergeByPropertyStoreTrump: CoreData.NSMergePolicy
    /**
     * The merge type.
     */
    mergeType: CoreData.NSMergePolicyType
    /**
     * Returns a merge policy initialized with a given policy type.
     * @paramLabel merge
     */
    constructor(merge: CoreData.NSMergePolicyType);
    /**
     * Resolves the conflicts in a given list.
     * @paramLabel mergeConflicts
     */
    resolve(mergeConflicts: any[]): void;
    /**
     * Resolves the conflicts in a given list.
     * @paramLabel optimisticLockingConflicts
     */
    resolve(optimisticLockingConflicts: CoreData.NSMergeConflict[]): void;
    /**
     * Resolves the conflicts in a given list.
     * @paramLabel constraintConflicts
     */
    resolve(constraintConflicts: CoreData.NSConstraintConflict[]): void;
}