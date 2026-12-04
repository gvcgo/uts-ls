export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * Error codes that indicate why the execution of the command buffer has failed.
 */
export class MTLCommandBufferError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain used by a command buffer when returning command buffer execution errors.
     */
    static errorDomain: Swift.String
    /**
     * No error occurred.
     */
    static none: Metal.MTLCommandBufferError.Code
    /**
     * An internal error that doesn't fit into the other categories. 
     */
    static internal: Metal.MTLCommandBufferError.Code
    /**
     * Execution of the command buffer took more time than the system allows, so execution was interrupted and aborted.
     */
    static timeout: Metal.MTLCommandBufferError.Code
    /**
     * Execution of the command buffer generated an unserviceable GPU page fault. 
     */
    static pageFault: Metal.MTLCommandBufferError.Code
    /**
     * Access to the Metal device has been revoked because this client has been responsible for too many timeouts or hangs.
     */
    static blacklisted: Metal.MTLCommandBufferError.Code
    static accessRevoked: Metal.MTLCommandBufferError.Code
    /**
     * The process does not have permission to use the Metal device.
     */
    static notPermitted: Metal.MTLCommandBufferError.Code
    /**
     * Insufficient memory was available to execute the command buffer.
     */
    static outOfMemory: Metal.MTLCommandBufferError.Code
    /**
     * The command buffer referenced an invalid resource. 
     */
    static invalidResource: Metal.MTLCommandBufferError.Code
    /**
     * One or more internal resource limits were reached that prevent using memoryless render pass attachments. 
     */
    static memoryless: Metal.MTLCommandBufferError.Code
    static stackOverflow: Metal.MTLCommandBufferError.Code
}