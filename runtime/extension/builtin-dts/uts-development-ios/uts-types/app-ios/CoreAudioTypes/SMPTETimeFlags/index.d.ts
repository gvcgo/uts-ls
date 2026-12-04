import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that defines SMPTE time flags.
 */
export class SMPTETimeFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static valid: CoreAudioTypes.SMPTETimeFlags
    static running: CoreAudioTypes.SMPTETimeFlags
}