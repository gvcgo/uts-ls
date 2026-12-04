import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * The general interface for classes that can act as containers in an object hierarchy.
 */
export interface MDLObjectContainerComponent<MDLObjectContainerComponent> extends NSFastEnumeration, MDLComponent, NSObjectProtocol{
    /**
     * Adds the specified object as a child of this object.
     * @paramLabel _
     */
    add<MDLObjectContainerComponent>(param1: ModelIO.MDLObject): void;
    /**
     * Removes the specified object from this object’s array of children.
     * @paramLabel _
     */
    remove<MDLObjectContainerComponent>(param1: ModelIO.MDLObject): void;
    count: Swift.Int
    /**
     * This object’s array of child objects.
     */
    objects: ModelIO.MDLObject[]
}