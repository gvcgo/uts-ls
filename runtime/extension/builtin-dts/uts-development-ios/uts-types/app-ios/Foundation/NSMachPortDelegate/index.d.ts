import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An interface for handling incoming Mach messages.
 */
export interface NSMachPortDelegate<NSMachPortDelegate> extends PortDelegate, NSObjectProtocol{
    /**
     * Process an incoming Mach message.
     * @paramLabel _
     */
    handleMachMessage<NSMachPortDelegate>(param1: Swift.UnsafeMutableRawPointer): void;
}