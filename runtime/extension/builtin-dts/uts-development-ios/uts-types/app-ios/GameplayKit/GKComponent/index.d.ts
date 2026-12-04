import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * The abstract superclass for creating objects that add specific gameplay functionality to an entity.
 */
export class GKComponent extends ObjectiveC.NSObject{
    /**
     * The entity that owns this component.
     */
    entity: GameplayKit.GKEntity
    /**
     * Performs any custom periodic actions defined by the component subclass.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    /**
     * Notifies the component that it has been assigned to an entity.
     */
    didAddToEntity(): void;
    /**
     * Notifies the component that it has been removed from an entity.
     */
    willRemoveFromEntity(): void;
    constructor();
}