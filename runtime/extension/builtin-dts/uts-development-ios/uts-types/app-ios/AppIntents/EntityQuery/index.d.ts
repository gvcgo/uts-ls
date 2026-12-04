import * as Self from 'Self';
import * as AppIntents from 'AppIntents';

export interface EntityQuery<EntityQuery, Self.Entity> extends Sendable, PersistentlyIdentifiable, DynamicOptionsProvider{
    constructor<EntityQuery>();
    /**
     * @paramLabel for
     */
    entities<EntityQuery>(_for: Self.Entity.ID[]): Self.Entity[];
    suggestedEntities<EntityQuery>(): Self.Result;
    suggestedEntities<EntityQuery>(): Self.Result;
    results<EntityQuery>(): Self.Result;
}