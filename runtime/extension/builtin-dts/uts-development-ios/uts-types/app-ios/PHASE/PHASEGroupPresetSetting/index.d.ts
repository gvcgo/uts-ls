import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * Settings for group presets.
 */
export class PHASEGroupPresetSetting extends ObjectiveC.NSObject{
    /**
     * Creates a group preset setting.
     * @paramLabel gain
     * @paramLabel rate
     * @paramLabel gainCurveType
     * @paramLabel rateCurveType
     */
    constructor(gain: Swift.Double, rate: Swift.Double, gainCurveType: PHASE.PHASECurveType, rateCurveType: PHASE.PHASECurveType);
    /**
     * The volume of audio playback.
     */
    gain: Swift.Double
    /**
     * The playback speed for audio.
     */
    rate: Swift.Double
    /**
     * A rate of change for the setting's volume.
     */
    gainCurveType: PHASE.PHASECurveType
    /**
     * A rate of change for the setting’s playback speed.
     */
    rateCurveType: PHASE.PHASECurveType
}