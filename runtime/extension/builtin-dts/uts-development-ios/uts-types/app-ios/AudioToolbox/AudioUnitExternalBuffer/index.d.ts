import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Allows an audio unit host application to tell an audio unit to use a specified buffer for its input callback.
 */
export class AudioUnitExternalBuffer{
    /**
     * @paramLabel buffer
     * @paramLabel size
     */
    constructor(buffer: Swift.UnsafeMutablePointer<Swift.UInt8>, size: Swift.UInt32);
}