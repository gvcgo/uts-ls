export * from "./PrepareState"
export * from "./SeekHandlerReason"
export * from "./StartHandlerReason"
export * from "./PrepareHandlerReason"
export * from "./RenderingState"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object that determines which audio to play.
 */
export class PHASESoundEvent extends ObjectiveC.NSObject{
    /**
     * Creates a sound event node with the given asset and mixer parameters.
     * @paramLabel engine
     * @paramLabel assetIdentifier
     * @paramLabel mixerParameters
     */
    constructor(engine: PHASE.PHASEEngine, assetIdentifier: Swift.String, mixerParameters: PHASE.PHASEMixerParameters);
    /**
     * Creates a sound event node with the given asset and mixer parameters.
     * @paramLabel engine
     * @paramLabel assetIdentifier
     */
    constructor(engine: PHASE.PHASEEngine, assetIdentifier: Swift.String);
    /**
     * Enables a sound event to play and runs the argument code when the sound event plays back.
     * @paramLabel completion
     */
    prepare(completion: (param0: (PHASE.PHASESoundEvent.PrepareHandlerReason))=> void): void;
    /**
     * Enables a sound event to play and runs the argument code when the sound event plays back.
     */
    prepare(): PHASE.PHASESoundEvent.PrepareHandlerReason;
    /**
     * Invokes the sound event and runs the specified code on completion.
     * @paramLabel completion
     */
    start(completion: (param0: (PHASE.PHASESoundEvent.StartHandlerReason))=> void): void;
    /**
     * Invokes the sound event and runs the specified code on completion.
     */
    start(): PHASE.PHASESoundEvent.StartHandlerReason;
    /**
     * Advances the sound event’s playback position to a specific time.
     * @paramLabel to
     * @paramLabel completion
     */
    seek(to: Swift.Double, completion: (param0: (PHASE.PHASESoundEvent.SeekHandlerReason))=> void): void;
    /**
     * Advances the sound event’s playback position to a specific time.
     * @paramLabel to
     */
    seek(to: Swift.Double): PHASE.PHASESoundEvent.SeekHandlerReason;
    /**
     * Pauses the sound event.
     */
    pause(): void;
    /**
     * Resumes the sound event.
     */
    resume(): void;
    /**
     * Stops a sound event and prevents it from resuming.
     */
    stopAndInvalidate(): void;
    /**
     * The sound event’s playback status.
     */
    renderingState: PHASE.PHASESoundEvent.RenderingState
    /**
     * The status of sound-event preparation.
     */
    prepareState: PHASE.PHASESoundEvent.PrepareState
    /**
     * The object's meta parameters.
     */
    metaParameters: 
    /**
     * Nodes in the event tree that control the volume of their child nodes.
     */
    mixers: 
    /**
     * A collection of audio streams for playback.
     */
    pushStreamNodes: 
    /**
     * A Boolean value that indicates whether the sound loops or stops on its own.
     */
    isIndefinite: Swift.Bool
}