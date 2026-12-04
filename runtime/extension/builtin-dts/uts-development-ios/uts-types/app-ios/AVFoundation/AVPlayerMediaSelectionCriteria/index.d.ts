import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that specifies the preferred languages and media characteristics for a player.
 */
export class AVPlayerMediaSelectionCriteria extends ObjectiveC.NSObject{
    /**
     * An array of language identifiers in preferred order.
     */
    preferredLanguages: Swift.String[]
    /**
     * An array of media characteristics in preferred order.
     */
    preferredMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]
    /**
     * An array of media characteristics that are essential to select when choosing media with a particular characteristic.
     */
    principalMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]
    /**
     * Creates media selection criteria with the principal media characteristics, and preferred languages and media characteristics.
     * @paramLabel preferredLanguages
     * @paramLabel preferredMediaCharacteristics
     */
    constructor(preferredLanguages: Swift.String[], preferredMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]);
    /**
     * Creates media selection criteria with the principal media characteristics, and preferred languages and media characteristics.
     * @paramLabel principalMediaCharacteristics
     * @paramLabel preferredLanguages
     * @paramLabel preferredMediaCharacteristics
     */
    constructor(principalMediaCharacteristics: AVFoundation.AVMediaCharacteristic[], preferredLanguages: Swift.String[], preferredMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]);
    /**
     * Creates media selection criteria with the principal media characteristics, and preferred languages and media characteristics.
     */
    constructor();
}