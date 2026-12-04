import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable object that represents a complete rendition of media selection options on an asset.
 */
export class AVMutableMediaSelection extends AVFoundation.AVMediaSelection{
    /**
     * Selects the media option in the specified media selection group.
     * @paramLabel _
     * @paramLabel in
     */
    select(param1: AVFoundation.AVMediaSelectionOption, _in: AVFoundation.AVMediaSelectionGroup): void;
    constructor();
}