import * as Swift from 'Swift';
import * as Self from 'Self';
import * as AppIntents from 'AppIntents';

export interface EntityPropertyQuery<EntityPropertyQuery> extends EntityQuery, Sendable, PersistentlyIdentifiable, DynamicOptionsProvider{
    /**
     * @paramLabel matching
     * @paramLabel mode
     * @paramLabel sortedBy
     * @paramLabel limit
     */
    entities<EntityPropertyQuery>(matching: Self.ComparatorMappingType[], mode: AppIntents.EntityQueryComparatorMode, sortedBy: AppIntents.EntityQuerySort<Self.Entity>[], limit: Swift.Int): Self.Result;
}

export namespace EntityPropertyQuery{
    export var properties: AppIntents.EntityQueryProperties<Self.Entity, Self.ComparatorMappingType>
    export var sortingOptions: AppIntents.EntityQuerySortingOptions<Self.Entity>
}