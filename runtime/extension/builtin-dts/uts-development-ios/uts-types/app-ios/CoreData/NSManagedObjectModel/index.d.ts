import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A programmatic representation of the 
 file describing your objects.
 */
export class NSManagedObjectModel extends ObjectiveC.NSObject{
    /**
     * Returns a merged model from a specified array for the version information in provided metadata.
     * @paramLabel from
     */
    static mergedModel(from: Foundation.Bundle[]): CoreData.NSManagedObjectModel;
    /**
     * Returns, for the version information in given metadata, a model merged from a given array of models.
     * @paramLabel byMerging
     */
    constructor(byMerging: CoreData.NSManagedObjectModel[]);
    /**
     * Returns, for the version information in given metadata, a model merged from a given array of models.
     */
    constructor();
    /**
     * Returns, for the version information in given metadata, a model merged from a given array of models.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * The entities of the model, keyed by name.
     */
    entitiesByName: 
    /**
     * The entities in the model.
     */
    entities: CoreData.NSEntityDescription[]
    /**
     * All the available configuration names of the model.
     */
    configurations: Swift.String[]
    /**
     * Returns the entities of the model for a specified configuration.
     * @paramLabel forConfigurationName
     */
    entities(forConfigurationName: Swift.String): CoreData.NSEntityDescription[];
    /**
     * Associates the specified entities with the model using the given configuration name.
     * @paramLabel _
     * @paramLabel forConfigurationName
     */
    setEntities(param1: CoreData.NSEntityDescription[], forConfigurationName: Swift.String): void;
    /**
     * Associates the specified fetch request with the receiver using the given name.
     * @paramLabel _
     * @paramLabel forName
     */
    setFetchRequestTemplate(param1: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>, forName: Swift.String): void;
    /**
     * Returns the fetch request with a specified name.
     * @paramLabel forName
     */
    fetchRequestTemplate(forName: Swift.String): CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>;
    /**
     * Returns a copy of the fetch request template with the variables substituted by values from the substitutions dictionary.
     * @paramLabel withName
     * @paramLabel substitutionVariables
     */
    fetchRequestFromTemplate(withName: Swift.String, substitutionVariables: ): CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>;
    /**
     * The localization dictionary of the model.
     */
    localizationDictionary: 
    /**
     * Returns a merged model from a specified array for the version information in provided metadata.
     * @paramLabel from
     * @paramLabel forStoreMetadata
     */
    static mergedModel(from: Foundation.Bundle[], forStoreMetadata: ): CoreData.NSManagedObjectModel;
    /**
     * Returns, for the version information in given metadata, a model merged from a given array of models.
     * @paramLabel byMerging
     * @paramLabel forStoreMetadata
     */
    constructor(byMerging: CoreData.NSManagedObjectModel[], forStoreMetadata: );
    /**
     * A dictionary of the receiver’s fetch request templates, keyed by name.
     */
    fetchRequestTemplatesByName: <Swift.String, CoreData.NSFetchRequest>
    /**
     * The set of developer-defined version identifiers for the model.
     */
    versionIdentifiers: Swift.Set<Swift.AnyHashable>
    /**
     * Returns a Boolean value that indicates whether a given configuration in the model is compatible with given metadata from a persistent store. 
     * @paramLabel withName
     * @paramLabel compatibleWithStoreMetadata
     */
    isConfiguration(withName: Swift.String, compatibleWithStoreMetadata: ): Swift.Bool;
    /**
     * A dictionary of the version hashes for the entities in the model, keyed by entity name.
     */
    entityVersionHashesByName: 
}