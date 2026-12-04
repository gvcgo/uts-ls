export * from "./Mark"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that contains information about the synthesized audio.
 */
export class AVSpeechSynthesisMarker extends ObjectiveC.NSObject{
    /**
     * The type that describes the text.
     */
    mark: AVFAudio.AVSpeechSynthesisMarker.Mark
    /**
     * The byte offset into the audio buffer.
     */
    byteSampleOffset: Swift.Int
    /**
     * The location and length of the request’s text.
     */
    textRange: Foundation._NSRange
    /**
     * Creates a marker with a type and location of the request’s text.
     * @paramLabel markerType
     * @paramLabel forTextRange
     * @paramLabel atByteSampleOffset
     */
    constructor(markerType: AVFAudio.AVSpeechSynthesisMarker.Mark, forTextRange: Foundation._NSRange, atByteSampleOffset: Swift.Int);
    /**
     * Creates a marker with a type and location of the request’s text.
     */
    constructor();
}