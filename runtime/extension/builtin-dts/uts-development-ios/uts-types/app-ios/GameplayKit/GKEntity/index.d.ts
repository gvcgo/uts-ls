import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * An object relevant to gameplay, with functionality entirely provided by a collection of component objects. 
 */
export class GKEntity extends ObjectiveC.NSObject{
    /**
     * Initializes a new entity object.
     */
    constructor();
    /**
     * Performs periodic updates for each of the entity’s components.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    /**
     * The entity’s list of components.
     */
    components: GameplayKit.GKComponent[]
    /**
     * Adds a component to the entity.
     * @paramLabel _
     */
    addComponent(param1: GameplayKit.GKComponent): void;
    /**
     * @paramLabel ofType
     */
    component<ComponentType>(ofType: ComponentType): ComponentType;
    /**
     * @paramLabel ofType
     */
    removeComponent<ComponentType>(ofType: ComponentType): void;
}