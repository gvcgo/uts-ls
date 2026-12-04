export * from "./Code"

import * as Swift from 'Swift';
import * as SoundAnalysis from 'SoundAnalysis';
import * as Foundation from 'Foundation';

/**
 * An error from the Sound Analysis framework.
 */
export class SNError{
    _nsError: Foundation.NSError
    /**
     * Creates an error code with a user information dictionary.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A statically accessible string that identifies the Sound Analysis error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error that represents a failure that no other error handles.
     */
    static unknownError: SoundAnalysis.SNError.Code
    /**
     * An error that occurs when the framework fails to analyze audio.
     */
    static operationFailed: SoundAnalysis.SNError.Code
    /**
     * An error that indicates the audio data’s format isn’t valid.
     */
    static invalidFormat: SoundAnalysis.SNError.Code
    /**
     * An error that indicates the sound classifier’s underlying Core ML model is an invalid model type.
     */
    static invalidModel: SoundAnalysis.SNError.Code
    /**
     * An error that indicates an audio file is invalid.
     */
    static invalidFile: SoundAnalysis.SNError.Code
}