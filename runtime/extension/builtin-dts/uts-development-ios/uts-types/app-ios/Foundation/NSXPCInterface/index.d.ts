import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An interface that may be sent to an exported object or remote object proxy.
 */
export class NSXPCInterface extends ObjectiveC.NSObject{
    /**
     * Returns an NSXPCInterface instance for a given protocol.
     * @paramLabel with
     */
    constructor(_with: ObjectiveC.);
    /**
     * The Objective-C protocol that this interface is based on.
     */
    protocol: ObjectiveC.
    /**
     * Sets the classes that can appear within the (numerically) specified collection object argument to the specified method.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel argumentIndex
     * @paramLabel ofReply
     */
    setClasses(param1: Swift.Set<Swift.AnyHashable>, _for: ObjectiveC.Selector, argumentIndex: Swift.Int, ofReply: Swift.Bool): void;
    /**
     * Returns the current list of allowed classes that can appear within the specified collection object argument to the specified method.
     * @paramLabel for
     * @paramLabel argumentIndex
     * @paramLabel ofReply
     */
    classes(_for: ObjectiveC.Selector, argumentIndex: Swift.Int, ofReply: Swift.Bool): Swift.Set<Swift.AnyHashable>;
    /**
     * Configures a specific parameter of a method to be sent as a proxy object instead of copied.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel argumentIndex
     * @paramLabel ofReply
     */
    setInterface(param1: Foundation.NSXPCInterface, _for: ObjectiveC.Selector, argumentIndex: Swift.Int, ofReply: Swift.Bool): void;
    /**
     * Returns the interface previously set for the specified selector and parameter.
     * @paramLabel _
     * @paramLabel argumentIndex
     * @paramLabel ofReply
     */
    forSelector(param1: ObjectiveC.Selector, argumentIndex: Swift.Int, ofReply: Swift.Bool): Foundation.NSXPCInterface;
    /**
     * Returns an NSXPCInterface instance for a given protocol.
     */
    constructor();
}