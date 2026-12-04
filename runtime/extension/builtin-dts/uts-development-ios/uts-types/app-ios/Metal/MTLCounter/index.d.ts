import * as Swift from 'Swift';

/**
 * An object that describes a counter.
 */
export interface MTLCounter<MTLCounter> extends NSObjectProtocol{
    /**
     * The name of the counter.
     */
    name: Swift.String
}