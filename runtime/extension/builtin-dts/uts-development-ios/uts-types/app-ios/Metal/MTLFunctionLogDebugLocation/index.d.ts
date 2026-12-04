import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The source code that logged a debug message.
 */
export interface MTLFunctionLogDebugLocation<MTLFunctionLogDebugLocation> extends NSObjectProtocol{
    /**
     * The name of the shader function.
     */
    functionName: Swift.String
    /**
     * The URL of the file that contains the shader function.
     */
    url: Foundation.URL
    /**
     * The line that the log message appears on.
     */
    line: Swift.Int
    /**
     * The column where the log message appears.
     */
    column: Swift.Int
}