import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that represents a communication channel.
 */
export class Port extends ObjectiveC.NSObject{
    /**
     * Marks the receiver as invalid and posts an 
 to the default notification center.
     */
    invalidate(): void;
    /**
     * A Boolean value that indicates whether the receiver is valid.
     */
    isValid: Swift.Bool
    /**
     * Sets the receiver’s delegate to a given object.
     * @paramLabel _
     */
    setDelegate(param1: Foundation.PortDelegate): void;
    /**
     * Returns the receiver’s delegate.
     */
    delegate(): Foundation.PortDelegate;
    /**
     * This method should be implemented by a subclass to set up monitoring of a port when added to a given run loop in a given input mode.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * This method should be implemented by a subclass to stop monitoring of a port when removed from a give run loop in a given input mode. 
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * The number of bytes of space reserved by the receiver for sending data.
     */
    reservedSpaceLength: Swift.Int
    /**
     * This method is provided for subclasses that have custom types of 
.
     * @paramLabel before
     * @paramLabel components
     * @paramLabel from
     * @paramLabel reserved
     */
    send(before: Foundation.Date, components: Foundation.NSMutableArray, from: Foundation.Port, reserved: Swift.Int): Swift.Bool;
    /**
     * This method is provided for subclasses that have custom types of 
.
     * @paramLabel before
     * @paramLabel msgid
     * @paramLabel components
     * @paramLabel from
     * @paramLabel reserved
     */
    send(before: Foundation.Date, msgid: Swift.Int, components: Foundation.NSMutableArray, from: Foundation.Port, reserved: Swift.Int): Swift.Bool;
    constructor();
    /**
     * Posted from the 
 method, which is invoked when the 
 is deallocated or when it notices that its communication channel has been damaged. The notification object is the 
 object that has become invalid. This notification does not contain a 
 dictionary.
     */
    static didBecomeInvalidNotification: Foundation.NSNotification.Name
}