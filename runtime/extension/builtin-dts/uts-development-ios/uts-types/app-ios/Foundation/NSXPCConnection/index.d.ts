export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A bidirectional communication channel between two processes.
 */
export class NSXPCConnection extends ObjectiveC.NSObject{
    /**
     * The name of the XPC service that this connection was configured to connect to.
     */
    serviceName: Swift.String
    /**
     * Initializes an 
 object to connect to an 
 object in an XPC service, identified by a service name.
     * @paramLabel listenerEndpoint
     */
    constructor(listenerEndpoint: Foundation.NSXPCListenerEndpoint);
    /**
     * If the connection was created with an 
 object, returns the endpoint object used.
     */
    endpoint: Foundation.NSXPCListenerEndpoint
    /**
     * The 
 object that describes the protocol for the exported object on this connection.
     */
    exportedInterface: Foundation.NSXPCInterface
    /**
     * An exported object for the connection.
     */
    exportedObject: any
    /**
     * Defines the 
 object that describes the protocol for the object represented by the 
. 
     */
    remoteObjectInterface: Foundation.NSXPCInterface
    /**
     * Returns a proxy for the remote object (that is, the 
 from the other side of this connection).
     */
    remoteObjectProxy: any
    /**
     * Returns a proxy for the remote object (that is, the object exported from the other side of this connection) with the specified error handler.
     * @paramLabel _
     */
    remoteObjectProxyWithErrorHandler(param1: (param0: (Error))=> void): any;
    /**
     * @paramLabel _
     */
    synchronousRemoteObjectProxyWithErrorHandler(param1: (param0: (Error))=> void): any;
    /**
     * An interruption handler that is called if the remote process exits or crashes.
     */
    interruptionHandler: (param0: void)=> void
    /**
     * An invalidation handler that is called if the connection can not be formed or the connection has terminated and may not be re-established.
     */
    invalidationHandler: (param0: void)=> void
    /**
     * Starts or resumes handling of messages on a connection.
     */
    resume(): void;
    /**
     * Suspends the connection.
     */
    suspend(): void;
    /**
     * Activates the connection.
     */
    activate(): void;
    /**
     * Invalidates the connection.
     */
    invalidate(): void;
    /**
     * The BSM audit session identifier for the connecting process.
     */
    auditSessionIdentifier: Swift.Int32
    /**
     * The process ID (PID) of the connecting process.
     */
    processIdentifier: Swift.Int32
    /**
     * The effective user ID (EUID) of the connecting process.
     */
    effectiveUserIdentifier: Swift.UInt32
    /**
     * The effective group ID (EGID) of the connecting process.
     */
    effectiveGroupIdentifier: Swift.UInt32
    /**
     * Returns the current connection, in the context of a call to a method on your exported object.
     */
    static current(): Foundation.NSXPCConnection;
    /**
     * Add a barrier block to execute on the connection.
     * @paramLabel _
     */
    scheduleSendBarrierBlock(param1: (param0: void)=> void): void;
    /**
     * Initializes an 
 object to connect to an 
 object in an XPC service, identified by a service name.
     */
    constructor();
}