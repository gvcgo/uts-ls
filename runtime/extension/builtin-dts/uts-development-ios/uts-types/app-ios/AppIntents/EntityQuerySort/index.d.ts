export * from "./Ordering"

import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export class EntityQuerySort<Entity>{
    by: Swift.PartialKeyPath<Entity>
    order: AppIntents.EntityQuerySort
}