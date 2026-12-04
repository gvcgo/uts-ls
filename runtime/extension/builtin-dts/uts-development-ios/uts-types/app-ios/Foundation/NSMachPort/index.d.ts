export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A port that can be used as an endpoint for distributed object connections (or raw messaging).
 */
export class NSMachPort extends Foundation.Port{
    /**
     * Creates and returns a port object configured with the specified options and the given Mach port.  
     * @paramLabel withMachPort
     */
    static port(withMachPort: Swift.UInt32): Foundation.Port;
    /**
     * Initializes a newly allocated 
 object with a given Mach port and the specified options. 
     * @paramLabel machPort
     */
    constructor(machPort: Swift.UInt32);
    /**
     * Sets the receiver’s delegate to a given object.
     * @paramLabel _
     */
    setDelegate(param1: Foundation.NSMachPortDelegate): void;
    /**
     * Returns the receiver’s delegate.
     */
    delegate(): Foundation.NSMachPortDelegate;
    /**
     * Creates and returns a port object configured with the specified options and the given Mach port.  
     * @paramLabel withMachPort
     * @paramLabel options
     */
    static port(withMachPort: Swift.UInt32, options: Foundation.NSMachPort.Options): Foundation.Port;
    /**
     * Initializes a newly allocated 
 object with a given Mach port and the specified options. 
     * @paramLabel machPort
     * @paramLabel options
     */
    constructor(machPort: Swift.UInt32, options: Foundation.NSMachPort.Options);
    /**
     * The Mach port used by the receiver, represented as an integer.
     */
    machPort: Swift.UInt32
    /**
     * Schedules the receiver into the run loop mode 
 of 
.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the receiver from the run loop mode 
 of 
.
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Initializes a newly allocated 
 object with a given Mach port and the specified options. 
     */
    constructor();
}