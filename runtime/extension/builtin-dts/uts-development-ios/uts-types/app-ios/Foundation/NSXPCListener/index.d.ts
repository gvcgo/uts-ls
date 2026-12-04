import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A listener that waits for new incoming connections, configures them, and accepts or rejects them.
 */
export class NSXPCListener extends ObjectiveC.NSObject{
    /**
     * Returns the singleton listener used to listen for incoming connections in an XPC service.
     */
    static service(): Foundation.NSXPCListener;
    /**
     * Returns a new anonymous listener connection.
     */
    static anonymous(): Foundation.NSXPCListener;
    /**
     * The delegate for the listener.
     */
    delegate: Foundation.NSXPCListenerDelegate
    /**
     * Returns an endpoint object that may be sent over an existing connection.
     */
    endpoint: Foundation.NSXPCListenerEndpoint
    /**
     * Starts processing of incoming requests.
     */
    resume(): void;
    /**
     * Suspends the listener.
     */
    suspend(): void;
    /**
     * Activates the listener.
     */
    activate(): void;
    /**
     * Invalidates the listener.
     */
    invalidate(): void;
    /**
     * Initializes a listener in a LaunchAgent or LaunchDaemon which has a name advertised in a 
 file.
     */
    constructor();
}