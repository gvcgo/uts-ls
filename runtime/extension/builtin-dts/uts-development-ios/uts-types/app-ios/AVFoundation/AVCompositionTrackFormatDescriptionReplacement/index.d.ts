import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that represents a format description and its replacement.
 */
export class AVCompositionTrackFormatDescriptionReplacement extends ObjectiveC.NSObject{
    /**
     * The format description to replace.
     */
    originalFormatDescription: CoreMedia.CMFormatDescription
    /**
     * The replacement format description.
     */
    replacementFormatDescription: CoreMedia.CMFormatDescription
    constructor();
}