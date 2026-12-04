import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a collection of mutually exclusive options for the presentation of media within an asset.
 */
export class AVMediaSelectionGroup extends ObjectiveC.NSObject{
    /**
     * A collection of mutually exclusive media selection options
     */
    options: AVFoundation.AVMediaSelectionOption[]
    /**
     * The default option in the group.
     */
    defaultOption: AVFoundation.AVMediaSelectionOption
    /**
     * A Boolean value that indicates whether it’s possible to present none of the options in the group when an associated player item is played.
     */
    allowsEmptySelection: Swift.Bool
    /**
     * Returns the media selection options that match the given property list.
     * @paramLabel withPropertyList
     */
    mediaSelectionOption(withPropertyList: any): AVFoundation.AVMediaSelectionOption;
    constructor();
    /**
     * Returns an array containing the media selection options from a given array that are playable.
     * @paramLabel from
     */
    static playableMediaSelectionOptions(from: AVFoundation.AVMediaSelectionOption[]): AVFoundation.AVMediaSelectionOption[];
    /**
     * Returns an array of media selection options, filtering them according to whether their locales match one of the specified languages. 
     * @paramLabel from
     * @paramLabel filteredAndSortedAccordingToPreferredLanguages
     */
    static mediaSelectionOptions(from: AVFoundation.AVMediaSelectionOption[], filteredAndSortedAccordingToPreferredLanguages: Swift.String[]): AVFoundation.AVMediaSelectionOption[];
    /**
     * Returns an array of media selection options, filtering them according to whether their locales match one of the specified languages. 
     * @paramLabel from
     * @paramLabel with
     */
    static mediaSelectionOptions(from: AVFoundation.AVMediaSelectionOption[], _with: Foundation.Locale): AVFoundation.AVMediaSelectionOption[];
    /**
     * Returns an array of media selection options, filtering them according to whether their locales match one of the specified languages. 
     * @paramLabel from
     * @paramLabel withMediaCharacteristics
     */
    static mediaSelectionOptions(from: AVFoundation.AVMediaSelectionOption[], withMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]): AVFoundation.AVMediaSelectionOption[];
    /**
     * Returns an array of media selection options, filtering them according to whether their locales match one of the specified languages. 
     * @paramLabel from
     * @paramLabel withoutMediaCharacteristics
     */
    static mediaSelectionOptions(from: AVFoundation.AVMediaSelectionOption[], withoutMediaCharacteristics: AVFoundation.AVMediaCharacteristic[]): AVFoundation.AVMediaSelectionOption[];
}