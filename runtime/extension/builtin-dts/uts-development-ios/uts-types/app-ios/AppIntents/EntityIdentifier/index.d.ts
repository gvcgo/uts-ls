import * as Entity from 'Entity';
import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class EntityIdentifier{
    entityType: AppIntents.AppEntity.Type
    identifier: Swift.String
    static valueMaximumLength: Swift.Int
    description: Swift.String
    /**
     * @paramLabel for
     */
    constructor<Entity>(_for: Entity);
    /**
     * @paramLabel for
     * @paramLabel identifier
     */
    constructor<Entity>(_for: Entity, identifier: Entity.ID);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    static defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppIntents.EntityIdentifier>
}