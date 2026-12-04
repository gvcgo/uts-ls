import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';

/**
 * The root class of most Objective-C class hierarchies, from which subclasses inherit a basic interface to the runtime system and the ability to behave as Objective-C objects.
 */
export class NSObject{
    /**
     * Invoked whenever a class or category is added to the Objective-C runtime; implement this method to perform class-specific behavior upon loading.
     */
    static load(): void;
    /**
     * Initializes the class before it receives its first message.
     */
    static initialize(): void;
    /**
     * Implemented by subclasses to initialize a new object (the receiver) immediately after memory for it has been allocated.
     */
    constructor();
    /**
     * The garbage collector invokes this method on the receiver before disposing of the memory it uses.
     */
    static finalize(): void;
    /**
     * The garbage collector invokes this method on the receiver before disposing of the memory it uses.
     */
    finalize(): void;
    /**
     * Returns the object returned by 
.
     */
    static copy(): any;
    /**
     * Returns the object returned by 
.
     */
    copy(): any;
    /**
     * Returns the object returned by 
 where the zone is 
.
     */
    static mutableCopy(): any;
    /**
     * Returns the object returned by 
 where the zone is 
.
     */
    mutableCopy(): any;
    /**
     * Returns a Boolean value that indicates whether instances of the receiver are capable of responding to a given selector.
     * @paramLabel to
     */
    static instancesRespond(to: ObjectiveC.Selector): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the target conforms to a given protocol.
     * @paramLabel to
     */
    static conforms(to: ObjectiveC.): Swift.Bool;
    /**
     * Locates and returns the address of the receiver’s implementation of a method so it can be called as a function.
     * @paramLabel for
     */
    static method(_for: ObjectiveC.Selector): ObjectiveC.IMP;
    /**
     * Locates and returns the address of the receiver’s implementation of a method so it can be called as a function.
     * @paramLabel for
     */
    method(_for: ObjectiveC.Selector): ObjectiveC.IMP;
    /**
     * Locates and returns the address of the implementation of the instance method identified by a given selector.
     * @paramLabel for
     */
    static instanceMethod(_for: ObjectiveC.Selector): ObjectiveC.IMP;
    /**
     * Handles messages the receiver doesn’t recognize.
     * @paramLabel _
     */
    static doesNotRecognizeSelector(param1: ObjectiveC.Selector): void;
    /**
     * Handles messages the receiver doesn’t recognize.
     * @paramLabel _
     */
    doesNotRecognizeSelector(param1: ObjectiveC.Selector): void;
    /**
     * Returns the object to which unrecognized messages should first be directed.
     * @paramLabel for
     */
    static forwardingTarget(_for: ObjectiveC.Selector): any;
    /**
     * Returns the object to which unrecognized messages should first be directed.
     * @paramLabel for
     */
    forwardingTarget(_for: ObjectiveC.Selector): any;
    /**
     * Returns a Boolean value that indicates whether the receiving class is a subclass of, or identical to, a given class.
     * @paramLabel of
     */
    static isSubclass(of: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Dynamically provides an implementation for a given selector for a class method.
     * @paramLabel _
     */
    static resolveClassMethod(param1: ObjectiveC.Selector): Swift.Bool;
    /**
     * Dynamically provides an implementation for a given selector for an instance method.
     * @paramLabel _
     */
    static resolveInstanceMethod(param1: ObjectiveC.Selector): Swift.Bool;
    static hash(): Swift.Int;
    /**
     * Returns the class object for the receiver’s superclass.
     */
    static superclass(): Swift.AnyObject.Type;
    hashValue: Swift.Int
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
}