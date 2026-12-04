import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioFileStreamPropertyFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * This flag is set when the callback 
 is invoked in the case that the value of the property has been cached and can be obtained later. 
     */
    static propertyIsCached: AudioToolbox.AudioFileStreamPropertyFlags
    /**
     * A property listener sets this flag to instruct the parser to cache the property value so that it remains available after the callback returns. 
     */
    static cacheProperty: AudioToolbox.AudioFileStreamPropertyFlags
}