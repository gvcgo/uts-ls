import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The protocol that delegates to the XPC listener use to accept or reject new connections.
 */
export interface NSXPCListenerDelegate<NSXPCListenerDelegate> extends NSObjectProtocol{
    /**
     * Accepts or rejects a new connection to the listener.
     * @paramLabel _
     * @paramLabel shouldAcceptNewConnection
     */
    listener<NSXPCListenerDelegate>(param1: Foundation.NSXPCListener, shouldAcceptNewConnection: Foundation.NSXPCConnection): Swift.Bool;
}