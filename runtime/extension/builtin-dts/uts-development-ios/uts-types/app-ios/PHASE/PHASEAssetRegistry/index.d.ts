import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A central repository of audio assets.
 */
export class PHASEAssetRegistry extends ObjectiveC.NSObject{
    /**
     * Registers a global metaparameter with the asset registry.
     * @paramLabel metaParameterDefinition
     */
    registerGlobalMetaParameter(metaParameterDefinition: PHASE.PHASEMetaParameterDefinition): PHASE.PHASEGlobalMetaParameterAsset;
    /**
     * Registers the root node of the sound event asset.
     * @paramLabel rootNode
     * @paramLabel identifier
     */
    registerSoundEventAsset(rootNode: PHASE.PHASESoundEventNodeDefinition, identifier: Swift.String): PHASE.PHASESoundEventNodeAsset;
    /**
     * Loads a sound asset from memory and adds it to the engine’s list of registered assets.
     * @paramLabel url
     * @paramLabel identifier
     * @paramLabel assetType
     * @paramLabel channelLayout
     * @paramLabel normalizationMode
     */
    registerSoundAsset(url: Foundation.URL, identifier: Swift.String, assetType: PHASE.PHASEAsset.AssetType, channelLayout: AVFAudio.AVAudioChannelLayout, normalizationMode: PHASE.PHASENormalizationMode): PHASE.PHASESoundAsset;
    /**
     * Loads a sound asset from memory and adds it to the engine’s list of registered assets.
     * @paramLabel data
     * @paramLabel identifier
     * @paramLabel format
     * @paramLabel normalizationMode
     */
    registerSoundAsset(data: Foundation.Data, identifier: Swift.String, format: AVFAudio.AVAudioFormat, normalizationMode: PHASE.PHASENormalizationMode): PHASE.PHASESoundAsset;
    /**
     * Deallocates system memory for a given asset and removes it from the engine’s list of registered assets.
     * @paramLabel identifier
     * @paramLabel completion
     */
    unregisterAsset(identifier: Swift.String, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Deallocates system memory for a given asset and removes it from the engine’s list of registered assets.
     * @paramLabel identifier
     */
    unregisterAsset(identifier: Swift.String): Swift.Bool;
    /**
     * Provides the asset named with the designated identifier.
     * @paramLabel forIdentifier
     */
    asset(forIdentifier: Swift.String): PHASE.PHASEAsset;
    /**
     * A dictionary of metaparameters that all sound event assets share.
     */
    globalMetaParameters: 
}