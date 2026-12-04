import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSetAudioSourceInCarIntent extends Intents.INIntent{
    /**
     * @paramLabel audioSource
     * @paramLabel relativeAudioSourceReference
     */
    constructor(audioSource: Intents.INCarAudioSource, relativeAudioSourceReference: Intents.INRelativeReference);
    audioSource: Intents.INCarAudioSource
    relativeAudioSourceReference: Intents.INRelativeReference
    constructor();
}