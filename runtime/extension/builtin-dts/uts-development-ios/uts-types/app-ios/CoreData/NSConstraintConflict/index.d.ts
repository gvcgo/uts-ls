import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * An encapsulation of conflicts that occur during an attempt to save a managed object.
 */
export class NSConstraintConflict extends ObjectiveC.NSObject{
    /**
     * The constraint that has been violated.
     */
    constraint: Swift.String[]
    /**
     * The values that the conflicting objects had when the conflict was created.
     */
    constraintValues: 
    /**
     * The object whose database row is using constraint values.
     */
    databaseObject: CoreData.NSManagedObject
    /**
     * The values currently stored in the database.
     */
    databaseSnapshot: 
    /**
     * The managed objects that are in conflict.
     */
    conflictingObjects: CoreData.NSManagedObject[]
    /**
     * The original property values of objects in violation of the constraint.
     */
    conflictingSnapshots: []
    /**
     * Initializes a constraint conflict.
     * @paramLabel constraint
     * @paramLabel database
     * @paramLabel databaseSnapshot
     * @paramLabel conflicting
     * @paramLabel conflictingSnapshots
     */
    constructor(constraint: Swift.String[], database: CoreData.NSManagedObject, databaseSnapshot: , conflicting: CoreData.NSManagedObject[], conflictingSnapshots: any[]);
    /**
     * Initializes a constraint conflict.
     */
    constructor();
}