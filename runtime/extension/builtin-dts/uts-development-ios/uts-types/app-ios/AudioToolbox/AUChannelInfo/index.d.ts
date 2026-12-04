import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The audio input and output channel capabilities for an audio unit. 
 */
export class AUChannelInfo{
    constructor();
    /**
     * @paramLabel inChannels
     * @paramLabel outChannels
     */
    constructor(inChannels: Swift.Int16, outChannels: Swift.Int16);
}