import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents the content key decryptor.
 */
export class AVContentKey extends ObjectiveC.NSObject{
    /**
     * The content key’s unique identifier.
     */
    contentKeySpecifier: AVFoundation.AVContentKeySpecifier
    constructor();
}