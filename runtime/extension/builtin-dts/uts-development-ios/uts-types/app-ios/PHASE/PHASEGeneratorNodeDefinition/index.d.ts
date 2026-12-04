import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A base class for nodes that provide audio data to generate sound.
 */
export class PHASEGeneratorNodeDefinition extends PHASE.PHASESoundEventNodeDefinition{
    /**
     * Selects a loudness correction strategy and reference level.
     * @paramLabel calibrationMode
     * @paramLabel level
     */
    setCalibrationMode(calibrationMode: PHASE.PHASECalibrationMode, level: Swift.Double): void;
    /**
     * A sound pressure level strategy for loudness correction.
     */
    calibrationMode: PHASE.PHASECalibrationMode
    /**
     * The node's loudness.
     */
    level: Swift.Double
    /**
     * A playback speed for the node's audio.
     */
    rate: Swift.Double
    /**
     * A group this node conforms to for gain and rate control. 
     */
    group: PHASE.PHASEGroup
    /**
     * A meta parameter that dynamically changes the audio’s loudness.
     */
    gainMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
    /**
     * A meta parameter that dynamically changes the audio's rate.
     */
    rateMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
    /**
     * An object that combines audio layers for the node's output.
     */
    mixerDefinition: PHASE.PHASEMixerDefinition
}