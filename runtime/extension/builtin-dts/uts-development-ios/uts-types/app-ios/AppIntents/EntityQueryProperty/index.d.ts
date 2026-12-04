import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class EntityQueryProperty<Entity, Subject, Property, PropertyType, ComparatorMappingType> extends AppIntents.EntityQueryPropertyDeclaration<τ_0_0, τ_0_4>{
    /**
     * @paramLabel _
     * @paramLabel entityProvider
     * @paramLabel comparators
     */
    constructor<Entity, Subject, Property, PropertyType, ComparatorMappingType>(param1: Swift.KeyPath<Subject, Property>, entityProvider: (param0: (Entity))=> Subject, comparators: (param0: void)=> AppIntents.AnyEntityQueryComparator<Entity, Subject, Property, PropertyType, ComparatorMappingType>[]);
    /**
     * @paramLabel _
     * @paramLabel comparators
     */
    constructor<Entity = Subject, Subject, Property, PropertyType, ComparatorMappingType>(param1: Swift.KeyPath<Subject, Property>, comparators: (param0: void)=> AppIntents.AnyEntityQueryComparator<Entity, Subject, Property, PropertyType, ComparatorMappingType>[]);
}