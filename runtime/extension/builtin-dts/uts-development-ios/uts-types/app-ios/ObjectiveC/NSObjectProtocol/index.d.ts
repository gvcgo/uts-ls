import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The group of methods that are fundamental to all Objective-C objects.
 */
export interface NSObjectProtocol<NSObjectProtocol>{
    /**
     * Returns a Boolean value that indicates whether the receiver and a given object are equal.
     * @paramLabel _
     */
    isEqual<NSObjectProtocol>(param1: any): Swift.Bool;
    /**
     * Returns an integer that can be used as a table address in a hash table structure.
     */
    hash: Swift.Int
    /**
     * Returns the class object for the receiver’s superclass.
     */
    superclass: Swift.AnyObject.Type
    self<NSObjectProtocol>(): NSObjectProtocol;
    /**
     * Sends a message to the receiver with two objects as arguments.
     * @paramLabel _
     */
    perform<NSObjectProtocol>(param1: ObjectiveC.Selector): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Sends a message to the receiver with two objects as arguments.
     * @paramLabel _
     * @paramLabel with
     */
    perform<NSObjectProtocol>(param1: ObjectiveC.Selector, _with: Any): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Sends a message to the receiver with two objects as arguments.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel with
     */
    perform<NSObjectProtocol>(param1: ObjectiveC.Selector, _with: Any, _with: Any): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Returns a Boolean value that indicates whether the receiver does not descend from 
.
     */
    isProxy<NSObjectProtocol>(): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver is an instance of given class or an instance of any class that inherits from that class.
     * @paramLabel of
     */
    isKind<NSObjectProtocol>(of: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver is an instance of a given class.
     * @paramLabel of
     */
    isMember<NSObjectProtocol>(of: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver conforms to a given protocol.
     * @paramLabel to
     */
    conforms<NSObjectProtocol>(to: ObjectiveC.): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver implements or inherits a method that can respond to a specified message.
     * @paramLabel to
     */
    responds<NSObjectProtocol>(to: ObjectiveC.Selector): Swift.Bool;
}