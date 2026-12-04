import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A model instance that specifies how to map a model from a source to a destination managed object model.
 */
export class NSMappingModel extends ObjectiveC.NSObject{
    /**
     * Returns a mapping model initialized from a given URL.
     * @paramLabel from
     * @paramLabel forSourceModel
     * @paramLabel destinationModel
     */
    constructor(from: Foundation.Bundle[], forSourceModel: CoreData.NSManagedObjectModel, destinationModel: CoreData.NSManagedObjectModel);
    /**
     * Returns a newly created mapping model that will migrate data from the source to the destination model.
     * @paramLabel forSourceModel
     * @paramLabel destinationModel
     */
    static inferredMappingModel(forSourceModel: CoreData.NSManagedObjectModel, destinationModel: CoreData.NSManagedObjectModel): CoreData.NSMappingModel;
    /**
     * Returns a mapping model initialized from a given URL.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * The entity mappings for the mapping model.
     */
    entityMappings: 
    /**
     * The entity mappings for the mapping model, keyed by name.
     */
    entityMappingsByName: 
    /**
     * Returns a mapping model initialized from a given URL.
     */
    constructor();
}