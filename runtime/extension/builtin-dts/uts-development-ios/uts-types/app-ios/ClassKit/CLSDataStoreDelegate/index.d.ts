import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * An interface the data store uses to request new contexts.
 */
export interface CLSDataStoreDelegate<CLSDataStoreDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for a new context with the given identifier for the given parent context.
     * @paramLabel forIdentifier
     * @paramLabel parentContext
     * @paramLabel parentIdentifierPath
     */
    createContext<CLSDataStoreDelegate>(forIdentifier: Swift.String, parentContext: ClassKit.CLSContext, parentIdentifierPath: Swift.String[]): ClassKit.CLSContext;
}