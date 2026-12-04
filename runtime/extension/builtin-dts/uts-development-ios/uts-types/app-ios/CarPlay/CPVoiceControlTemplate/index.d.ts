import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays a voice control indicator during audio input.
 */
export class CPVoiceControlTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a voice control template with a list of voice control states.
     * @paramLabel voiceControlStates
     */
    constructor(voiceControlStates: CarPlay.CPVoiceControlState[]);
    /**
     * The array of voice control states available to the template.
     */
    voiceControlStates: CarPlay.CPVoiceControlState[]
    /**
     * Changes the template’s state to the one matching the specified identifier.
     * @paramLabel withIdentifier
     */
    activateVoiceControlState(withIdentifier: Swift.String): void;
    /**
     * The identifier of the template’s current voice control state.
     */
    activeStateIdentifier: Swift.String
    /**
     * Creates a voice control template with a list of voice control states.
     */
    constructor();
}