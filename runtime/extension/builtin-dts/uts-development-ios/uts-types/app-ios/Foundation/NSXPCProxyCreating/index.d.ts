import * as Foundation from 'Foundation';

/**
 * Methods for creating new proxy objects.
 */
export interface NSXPCProxyCreating<NSXPCProxyCreating>{
    /**
     * Returns a proxy object with no error handling block.
     */
    remoteObjectProxy<NSXPCProxyCreating>(): any;
    /**
     * Returns a proxy object that invokes the error handling block if an error occurs on the connection.
     * @paramLabel _
     */
    remoteObjectProxyWithErrorHandler<NSXPCProxyCreating>(param1: (param0: (Error))=> void): any;
    /**
     * @paramLabel _
     */
    synchronousRemoteObjectProxyWithErrorHandler<NSXPCProxyCreating>(param1: (param0: (Error))=> void): any;
}