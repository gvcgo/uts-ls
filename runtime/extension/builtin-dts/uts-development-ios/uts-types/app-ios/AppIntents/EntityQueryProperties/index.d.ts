import * as AppIntents from 'AppIntents';

export class EntityQueryProperties<Entity, ComparatorMappingType>{
    /**
     * @paramLabel properties
     */
    constructor<Entity, ComparatorMappingType>(properties: (param0: void)=> AppIntents.EntityQueryPropertyDeclaration<Entity, ComparatorMappingType>[]);
}