import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

/**
 * The base class for objects that are part of a 3D asset, including meshes, cameras, and lights.
 */
export class MDLObject extends ObjectiveC.NSObject{
    components: ModelIO.MDLComponent[]
    /**
     * Associates a component with the object for the specified protocol.
     * @paramLabel _
     * @paramLabel for
     */
    setComponent(param1: ModelIO.MDLComponent, _for: ObjectiveC.): void;
    /**
     * Returns the object’s component for the specified protocol.
     * @paramLabel to
     */
    componentConforming(to: ObjectiveC.): ModelIO.MDLComponent;
    /**
     * The parent object that contains this object.
     */
    parent: ModelIO.MDLObject
    /**
     * The primary object, if applicable, of which this object is an instance.
     */
    instance: ModelIO.MDLObject
    /**
     * A path that identifies the object in an asset's object hierarchy using object names.
     */
    path: Swift.String
    /**
     * Returns the child object at the specified path.
     * @paramLabel _
     */
    atPath(param1: Swift.String): ModelIO.MDLObject;
    /**
     * Executes the specified block using each object in this object's child hierarchy. 
     * @paramLabel of
     * @paramLabel root
     * @paramLabel using
     * @paramLabel stopPointer
     */
    enumerateChildObjects(of: Swift.AnyObject.Type, root: ModelIO.MDLObject, using: (param0: [ModelIO.MDLObject, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void, stopPointer: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): void;
    /**
     * A component that manages this object’s spatial transform and its changes over time.
     */
    transform: ModelIO.MDLTransformComponent
    /**
     * A component that manages this object’s collection of children.
     */
    children: ModelIO.MDLObjectContainerComponent
    /**
     * A Boolean value indicating whether this object should be used in rendering.
     */
    hidden: Swift.Bool
    /**
     * Adds a child object to this object, creating a container for the object’s children if necessary.
     * @paramLabel _
     */
    addChild(param1: ModelIO.MDLObject): void;
    /**
     * Returns the minimum region entirely enclosing the object’s contents at the specified time sample.
     * @paramLabel atTime
     */
    boundingBox(atTime: Swift.Double): ModelIO.MDLAxisAlignedBoundingBox;
    constructor();
}