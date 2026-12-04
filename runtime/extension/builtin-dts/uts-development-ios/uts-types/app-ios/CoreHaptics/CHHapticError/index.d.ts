export * from "./Code"

import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';
import * as Foundation from 'Foundation';

/**
 * A structure that represents a framework error.
 */
export class CHHapticError{
    _nsError: Foundation.NSError
    /**
     * Creates a haptic error with an error code and user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A static string representation of the error domain.
     */
    static errorDomain: Swift.String
    /**
     * Your app requested haptic playback when the engine wasn’t running.
     */
    static engineNotRunning: CoreHaptics.CHHapticError.Code
    /**
     * Your app requested an operation that the haptic engine disallows.
     */
    static operationNotPermitted: CoreHaptics.CHHapticError.Code
    /**
     * The haptic engine timed out while starting.
     */
    static engineStartTimeout: CoreHaptics.CHHapticError.Code
    /**
     * The current device doesn’t support the haptic engine.
     */
    static notSupported: CoreHaptics.CHHapticError.Code
    /**
     * The haptic server failed to initialize.
     */
    static serverInitFailed: CoreHaptics.CHHapticError.Code
    /**
     * Your app lost its connection to the haptic server.
     */
    static serverInterrupted: CoreHaptics.CHHapticError.Code
    /**
     * The current pattern player is no longer valid due to a server error.
     */
    static invalidPatternPlayer: CoreHaptics.CHHapticError.Code
    /**
     * Your app passed an invalid pattern to the haptic engine or player.
     */
    static invalidPatternData: CoreHaptics.CHHapticError.Code
    /**
     * A pattern in the dictionary is missing a required field.
     */
    static invalidPatternDictionary: CoreHaptics.CHHapticError.Code
    /**
     * The system invalidated the audio session associated with the haptic engine.
     */
    static invalidAudioSession: CoreHaptics.CHHapticError.Code
    /**
     * Your app attempted to initialize the haptic engine with an invalid configuration parameter.
     */
    static invalidEngineParameter: CoreHaptics.CHHapticError.Code
    /**
     * A pattern dictionary or parameter array contains an unknown or invalid parameter type.
     */
    static invalidParameterType: CoreHaptics.CHHapticError.Code
    /**
     * The type of an event in the dictionary is invalid.
     */
    static invalidEventType: CoreHaptics.CHHapticError.Code
    /**
     * The time of an event in the dictionary is invalid.
     */
    static invalidEventTime: CoreHaptics.CHHapticError.Code
    /**
     * An event in the dictionary has an invalid duration.
     */
    static invalidEventDuration: CoreHaptics.CHHapticError.Code
    /**
     * A pattern dictionary or an event array contain a reference to an invalid audio resource.
     */
    static invalidAudioResource: CoreHaptics.CHHapticError.Code
    /**
     * The framework didn’t locate a named resource.
     */
    static resourceNotAvailable: CoreHaptics.CHHapticError.Code
    /**
     * An event is missing a required field.
     */
    static badEventEntry: CoreHaptics.CHHapticError.Code
    /**
     * A parameter in an event is missing a required field.
     */
    static badParameterEntry: CoreHaptics.CHHapticError.Code
    /**
     * The time offset passed to the haptic engine is invalid.
     */
    static invalidTime: CoreHaptics.CHHapticError.Code
    /**
     * The system couldn’t find an audio file or haptic asset.
     */
    static fileNotFound: CoreHaptics.CHHapticError.Code
    /**
     * The operation failed due to power restrictions.
     */
    static insufficientPower: CoreHaptics.CHHapticError.Code
    /**
     * An operation failed due to an unknown error.
     */
    static unknownError: CoreHaptics.CHHapticError.Code
    /**
     * The operation failed due to a lack of memory.
     */
    static memoryError: CoreHaptics.CHHapticError.Code
}