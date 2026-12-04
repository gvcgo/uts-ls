import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A node that plays complete audio data.
 */
export class PHASESamplerNodeDefinition extends PHASE.PHASEGeneratorNodeDefinition{
    /**
     * Creates a named sampler node with the given sound asset and mixer.
     * @paramLabel soundAssetIdentifier
     * @paramLabel mixerDefinition
     * @paramLabel identifier
     */
    constructor(soundAssetIdentifier: Swift.String, mixerDefinition: PHASE.PHASEMixerDefinition, identifier: Swift.String);
    /**
     * Creates a named sampler node with the given sound asset and mixer.
     * @paramLabel soundAssetIdentifier
     * @paramLabel mixerDefinition
     */
    constructor(soundAssetIdentifier: Swift.String, mixerDefinition: PHASE.PHASEMixerDefinition);
    /**
     * The name of the audio this node plays.
     */
    assetIdentifier: Swift.String
    /**
     * The action the engine performs after it temporarily removes the node's sound from the audio output.
     */
    cullOption: PHASE.PHASECullOption
    /**
     * An option that determines whether the node's audio plays in a loop.
     */
    playbackMode: PHASE.PHASEPlaybackMode
}