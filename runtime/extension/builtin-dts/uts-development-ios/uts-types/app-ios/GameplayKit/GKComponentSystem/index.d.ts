import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

export class GKComponentSystem<ComponentType> extends ObjectiveC.NSObject{
    /**
     * The class of components managed by the component system.
     */
    componentClass: Swift.AnyObject.Type
    /**
     * The component system’s list of components.
     */
    components: ComponentType[]
    /**
     * Initializes a component system to manage components of the specified class.
     * @paramLabel componentClass
     */
    constructor<ComponentType>(componentClass: Swift.AnyObject.Type);
    /**
     * Adds any instances of the component system’s component class in the specified entity to the component system.
     * @paramLabel _
     */
    addComponent<ComponentType>(param1: ComponentType): void;
    /**
     * Adds any instances of the component system’s component class in the specified entity to the component system.
     * @paramLabel foundIn
     */
    addComponent<ComponentType>(foundIn: GameplayKit.GKEntity): void;
    /**
     * Removes any instances of the component system’s component class in the specified entity from the component system.
     * @paramLabel foundIn
     */
    removeComponent<ComponentType>(foundIn: GameplayKit.GKEntity): void;
    /**
     * Removes any instances of the component system’s component class in the specified entity from the component system.
     * @paramLabel _
     */
    removeComponent<ComponentType>(param1: ComponentType): void;
    /**
     * Tells all component instances managed by the system to perform their custom periodic actions.
     * @paramLabel deltaTime
     */
    update<ComponentType>(deltaTime: Swift.Double): void;
    /**
     * @paramLabel at
     */
    classForGenericArgument<ComponentType>(at: Swift.Int): Swift.AnyObject.Type;
    /**
     * Initializes a component system to manage components of the specified class.
     */
    constructor<ComponentType>();
}