import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Types that represent sound format descriptions.
 */
export class CMSoundDescriptionFlavor{
    /**
     * Creates a sound description flavor.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * Creates a sound description flavor.
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    /**
     * A sound description that selects the QuickTime movie format.
     */
    static quickTimeMovie: CoreMedia.CMSoundDescriptionFlavor
    /**
     * A sound description that selects the second version of the QuickTime movie format.
     */
    static quickTimeMovieV2: CoreMedia.CMSoundDescriptionFlavor
    /**
     * A sound description that selects the ISO family sample format.
     */
    static isoFamily: CoreMedia.CMSoundDescriptionFlavor
    /**
     * A sound description that selects the 3GP family sample format.
     */
    static mobile3GPFamily: CoreMedia.CMSoundDescriptionFlavor
}