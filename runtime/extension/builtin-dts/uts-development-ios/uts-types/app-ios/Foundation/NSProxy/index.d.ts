import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract superclass defining an API for objects that act as stand-ins for other objects or for objects that don’t exist yet.
 */
export class NSProxy{
    /**
     * Returns a new instance of the receiving class 
     */
    static alloc(): NSProxy;
    static class(): Swift.AnyObject.Type;
    /**
     * Passes a given invocation to the real object the proxy represents.
     * @paramLabel _
     */
    static forwardInvocation(param1: Foundation.NSInvocation): void;
    /**
     * Passes a given invocation to the real object the proxy represents.
     * @paramLabel _
     */
    forwardInvocation(param1: Foundation.NSInvocation): void;
    /**
     * Deallocates the memory occupied by the receiver.
     */
    static dealloc(): void;
    /**
     * Deallocates the memory occupied by the receiver.
     */
    dealloc(): void;
    /**
     * The garbage collector invokes this method on the receiver before disposing of the memory it uses.
     */
    static finalize(): void;
    /**
     * The garbage collector invokes this method on the receiver before disposing of the memory it uses.
     */
    finalize(): void;
    /**
     * A string containing the real class name and the id of the receiver as a hexadecimal number.
     */
    description: Swift.String
    /**
     * A string containing the real class name and the id of the receiver as a hexadecimal number.
     */
    debugDescription: Swift.String
    /**
     * Returns a Boolean value that indicates whether the receiving class responds to a given selector.
     * @paramLabel to
     */
    static responds(to: ObjectiveC.Selector): Swift.Bool;
    static description(): Swift.String;
    static debugDescription(): Swift.String;
}