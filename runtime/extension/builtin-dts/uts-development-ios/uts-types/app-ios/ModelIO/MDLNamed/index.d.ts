import * as Swift from 'Swift';

/**
 * The common interface for Model I/O objects that expose a human-readable name.
 */
export interface MDLNamed<MDLNamed>{
    /**
     * A descriptive name for the object.
     */
    name: Swift.String
}