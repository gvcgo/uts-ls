export * from "./Code"

import * as Swift from 'Swift';
import * as PHASE from 'PHASE';
import * as Foundation from 'Foundation';

/**
 * A sound event error that PHASE reports.
 */
export class PHASESoundEventError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A unique error domain for sound events. 
     */
    static errorDomain: Swift.String
    /**
     * An error the framework throws when it fails to find a particular sound event.
     */
    static notFound: PHASE.PHASESoundEventError.Code
    /**
     * An error that indicates a sound event contains invalid data.
     */
    static badData: PHASE.PHASESoundEventError.Code
    /**
     * An error that indicates a sound event object is no longer valid.
     */
    static invalidInstance: PHASE.PHASESoundEventError.Code
    /**
     * An error that indicates the app misconfigures data or calls the framework in unsupported succession.
     */
    static apiMisuse: PHASE.PHASESoundEventError.Code
    /**
     * An error the framework throws when engine initialization interrupts sound event playback.
     */
    static systemNotInitialized: PHASE.PHASESoundEventError.Code
    /**
     * An error the framework throws when a sound event depletes system memory.
     */
    static outOfMemory: PHASE.PHASESoundEventError.Code
}