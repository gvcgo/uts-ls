import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A log entry generated when the Metal device object executed a command buffer.
 */
export interface MTLFunctionLog<MTLFunctionLog> extends NSObjectProtocol{
    /**
     * The type of message that was logged.
     */
    type: Metal.MTLFunctionLogType
    /**
     * The label for the encoder that logged the message.
     */
    encoderLabel: Swift.String
    /**
     * When known, the function object corresponding to the logged message.
     */
    function: Metal.MTLFunction
    /**
     * If known, the location of the logging command within a shader source file.
     */
    debugLocation: Metal.MTLFunctionLogDebugLocation
}