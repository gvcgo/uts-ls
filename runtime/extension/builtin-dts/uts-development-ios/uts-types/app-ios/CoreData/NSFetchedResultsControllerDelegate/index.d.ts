import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A delegate protocol that describes the methods that will be called by the associated fetched results controller when the fetch results have changed.
 */
export interface NSFetchedResultsControllerDelegate<NSFetchedResultsControllerDelegate> extends NSObjectProtocol{
    /**
     * Returns the name for a given section.
     * @paramLabel _
     * @paramLabel didChangeContentWith
     */
    controller<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>, didChangeContentWith: Swift.CollectionDifference<CoreData.NSManagedObjectID>): void;
    /**
     * Returns the name for a given section.
     * @paramLabel _
     * @paramLabel didChange
     * @paramLabel at
     * @paramLabel for
     * @paramLabel newIndexPath
     */
    controller<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>, didChange: any, at: Foundation.IndexPath, _for: CoreData.NSFetchedResultsChangeType, newIndexPath: Foundation.IndexPath): void;
    /**
     * Returns the name for a given section.
     * @paramLabel _
     * @paramLabel didChange
     * @paramLabel atSectionIndex
     * @paramLabel for
     */
    controller<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>, didChange: CoreData.NSFetchedResultsSectionInfo, atSectionIndex: Swift.Int, _for: CoreData.NSFetchedResultsChangeType): void;
    /**
     * Notifies the receiver that the fetched results controller is about to start processing of one or more changes due to an add, remove, move, or update.  
     * @paramLabel _
     */
    controllerWillChangeContent<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>): void;
    /**
     * Notifies the receiver that the fetched results controller has completed processing of one or more changes due to an add, remove, move, or update.
     * @paramLabel _
     */
    controllerDidChangeContent<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>): void;
    /**
     * Returns the name for a given section.
     * @paramLabel _
     * @paramLabel sectionIndexTitleForSectionName
     */
    controller<NSFetchedResultsControllerDelegate>(param1: CoreData.NSFetchedResultsController<CoreData.NSFetchRequestResult>, sectionIndexTitleForSectionName: Swift.String): Swift.String;
}