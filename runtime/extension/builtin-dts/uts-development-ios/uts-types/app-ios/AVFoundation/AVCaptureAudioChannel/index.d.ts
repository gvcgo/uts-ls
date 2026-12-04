import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object that monitors average and peak power levels for an audio channel in a capture connection.
 */
export class AVCaptureAudioChannel extends ObjectiveC.NSObject{
    /**
     * The instantaneous average power level in decibels.
     */
    averagePowerLevel: Swift.Float
    /**
     * The peak hold power level in decibels.
     */
    peakHoldLevel: Swift.Float
}