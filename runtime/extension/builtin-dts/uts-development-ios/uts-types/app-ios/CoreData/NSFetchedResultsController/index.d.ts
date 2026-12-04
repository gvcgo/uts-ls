import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

export class NSFetchedResultsController<ResultType> extends ObjectiveC.NSObject{
    /**
     * Returns a fetch request controller initialized using the given arguments.
     * @paramLabel fetchRequest
     * @paramLabel managedObjectContext
     * @paramLabel sectionNameKeyPath
     * @paramLabel cacheName
     */
    constructor<ResultType>(fetchRequest: CoreData.NSFetchRequest<ResultType>, managedObjectContext: CoreData.NSManagedObjectContext, sectionNameKeyPath: Swift.String, cacheName: Swift.String);
    /**
     * Executes the controller’s fetch request.
     */
    performFetch<ResultType>(): void;
    /**
     * The fetch request used to do the fetching.
     */
    fetchRequest: CoreData.NSFetchRequest<ResultType>
    /**
     * The managed object context used to fetch objects.
     */
    managedObjectContext: CoreData.NSManagedObjectContext
    /**
     * The key path of the attribute that determines which section the fetched entity belongs to.
     */
    sectionNameKeyPath: Swift.String
    /**
     * The name of the file used to cache section information.
     */
    cacheName: Swift.String
    /**
     * The object that is notified when the fetched results changed.
     */
    delegate: CoreData.NSFetchedResultsControllerDelegate
    /**
     * Deletes the cached section information with the given name.
     * @paramLabel withName
     */
    static deleteCache<ResultType>(withName: Swift.String): void;
    /**
     * The results of the fetch.
     */
    fetchedObjects: ResultType[]
    /**
     * Returns the object at the given index path in the fetch results.
     * @paramLabel at
     */
    object<ResultType>(at: Foundation.IndexPath): ResultType;
    /**
     * Returns the index path of a given object.
     * @paramLabel forObject
     */
    indexPath<ResultType>(forObject: ResultType): Foundation.IndexPath;
    /**
     * Returns the corresponding section index entry for a given section name.
     * @paramLabel forSectionName
     */
    sectionIndexTitle<ResultType>(forSectionName: Swift.String): Swift.String;
    /**
     * The array of section index titles.
     */
    sectionIndexTitles: Swift.String[]
    /**
     * The sections for the fetch results.
     */
    sections: CoreData.NSFetchedResultsSectionInfo[]
    /**
     * Returns the section number for a given section title and index in the section index.
     * @paramLabel forSectionIndexTitle
     * @paramLabel at
     */
    section<ResultType>(forSectionIndexTitle: Swift.String, at: Swift.Int): Swift.Int;
    /**
     * Returns a fetch request controller initialized using the given arguments.
     */
    constructor<ResultType>();
}