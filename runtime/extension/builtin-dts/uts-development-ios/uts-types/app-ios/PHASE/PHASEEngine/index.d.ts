export * from "./UpdateMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object that manages audio assets, controls playback, and configures environmental effects.
 */
export class PHASEEngine extends ObjectiveC.NSObject{
    /**
     * Creates an engine updated by the app or framework.
     * @paramLabel updateMode
     */
    constructor(updateMode: PHASE.PHASEEngine.UpdateMode);
    /**
     * Starts or resumes all audio playback.
     */
    start(): void;
    /**
     * Pauses all audio playback.
     */
    pause(): void;
    /**
     * Stops all audio playback.
     */
    stop(): void;
    /**
     * Processes app commands and increments framework processing.
     */
    update(): void;
    /**
     * The mode the engine implements to create a 3D sound experience.
     */
    outputSpatializationMode: PHASE.PHASESpatializationMode
    /**
     * The status of the engine's audio playback.
     */
    renderingState: PHASE.PHASESoundEvent.RenderingState
    /**
     * The main object to which the app adds child objects.
     */
    rootObject: PHASE.PHASEObject
    /**
     * The physical matter through which sound travels.
     */
    defaultMedium: PHASE.PHASEMedium
    /**
     * The environmental surroundings that determine how sound resonates.
     */
    defaultReverbPreset: PHASE.PHASEReverbPreset
    /**
     * A conversion factor from seconds to your app’s preferred unit of time. 
     */
    unitsPerSecond: Swift.Double
    /**
     * A conversion factor from meters to your app's preferred unit of measurement.
     */
    unitsPerMeter: Swift.Double
    /**
     * An object that loads and unloads audio resources.
     */
    assetRegistry: PHASE.PHASEAssetRegistry
    /**
     * A collection of the sounds that play under various runtime circumstances.
     */
    soundEvents: PHASE.PHASESoundEvent[]
    /**
     * A list of named groups that contain sounds the app operates on collectively.
     */
    groups: 
    /**
     * An array of objects that reduce the volume of simultaneously playing sounds.
     */
    duckers: PHASE.PHASEDucker[]
    /**
     * The settings that define playback for a group of sounds.
     */
    activeGroupPreset: PHASE.PHASEGroupPreset
}