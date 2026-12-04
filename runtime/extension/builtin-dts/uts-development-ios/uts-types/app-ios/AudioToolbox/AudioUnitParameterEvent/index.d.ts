export * from "./__Unnamed_union_eventValues"

import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A scheduled change to an audio unit parameter’s value.
 */
export class AudioUnitParameterEvent{
    constructor();
    /**
     * @paramLabel scope
     * @paramLabel element
     * @paramLabel parameter
     * @paramLabel eventType
     * @paramLabel eventValues
     */
    constructor(scope: Swift.UInt32, element: Swift.UInt32, parameter: Swift.UInt32, eventType: AudioToolbox.AUParameterEventType, eventValues: AudioToolbox.AudioUnitParameterEvent.__Unnamed_union_eventValues);
}