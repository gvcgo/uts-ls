import * as Swift from 'Swift';

/**
 * A protocol that defines the interface for section objects vended by a fetched results controller.
 */
export interface NSFetchedResultsSectionInfo<NSFetchedResultsSectionInfo>{
    /**
     * The name of the section.
     */
    name: Swift.String
    /**
     * The index title of the section.
     */
    indexTitle: Swift.String
    /**
     * The number of objects (rows) in the section.
     */
    numberOfObjects: Swift.Int
    /**
     * The array of objects in the section.
     */
    objects: any[]
}