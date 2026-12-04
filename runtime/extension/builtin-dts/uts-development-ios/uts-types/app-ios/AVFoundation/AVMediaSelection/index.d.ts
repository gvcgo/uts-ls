import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a complete rendition of media selection options on an asset.
 */
export class AVMediaSelection extends ObjectiveC.NSObject{
    /**
     * The asset associated with the media selection.
     */
    asset: AVFoundation.AVAsset
    /**
     * Returns the media selection option that’s currently selected in the specified group.
     * @paramLabel in
     */
    selectedMediaOption(_in: AVFoundation.AVMediaSelectionGroup): AVFoundation.AVMediaSelectionOption;
    /**
     * Indicates whether the specified media selection group is subject to automatic media selection.
     * @paramLabel to
     */
    mediaSelectionCriteriaCanBeAppliedAutomatically(to: AVFoundation.AVMediaSelectionGroup): Swift.Bool;
    constructor();
}