import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';

/**
 * A coder that encodes and decodes objects that your app sends over an XPC connection.
 */
export class NSXPCCoder extends Foundation.NSCoder{
    /**
     * An optional user information object associated with the coder.
     */
    userInfo: ObjectiveC.NSObjectProtocol
    /**
     * The connection currently performing encoding or decoding.
     */
    connection: Foundation.NSXPCConnection
    constructor();
}