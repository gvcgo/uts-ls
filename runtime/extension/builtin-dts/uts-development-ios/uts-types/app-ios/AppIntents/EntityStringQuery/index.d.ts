import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Self from 'Self';

export interface EntityStringQuery<EntityStringQuery> extends EntityQuery, Sendable, PersistentlyIdentifiable, DynamicOptionsProvider{
    /**
     * @paramLabel matching
     */
    entities<EntityStringQuery>(matching: Swift.String): Self.Result;
}