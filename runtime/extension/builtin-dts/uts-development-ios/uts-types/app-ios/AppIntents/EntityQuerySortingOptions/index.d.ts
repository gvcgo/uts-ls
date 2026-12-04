import * as AppIntents from 'AppIntents';

export class EntityQuerySortingOptions<Entity>{
    constructor<Entity>();
    /**
     * @paramLabel content
     */
    constructor<Entity>(content: (param0: void)=> AppIntents.EntityQuerySortableByProperty<Entity>[]);
}