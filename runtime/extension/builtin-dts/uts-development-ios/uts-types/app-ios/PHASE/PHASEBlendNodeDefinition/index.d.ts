import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A node that smoothly fades between the audio of its child nodes.
 */
export class PHASEBlendNodeDefinition extends PHASE.PHASESoundEventNodeDefinition{
    /**
     * Creates a named blend node for spatial audio output.
     * @paramLabel blendMetaParameterDefinition
     * @paramLabel identifier
     */
    constructor(blendMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition, identifier: Swift.String);
    /**
     * Creates a named blend node for spatial audio output.
     * @paramLabel blendMetaParameterDefinition
     */
    constructor(blendMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition);
    /**
     * Creates a named blend node for spatial audio output.
     * @paramLabel spatialMixerDefinition
     * @paramLabel identifier
     */
    constructor(spatialMixerDefinition: PHASE.PHASESpatialMixerDefinition, identifier: Swift.String);
    /**
     * Creates a named blend node for spatial audio output.
     * @paramLabel spatialMixerDefinition
     */
    constructor(spatialMixerDefinition: PHASE.PHASESpatialMixerDefinition);
    /**
     * The meta parameter definition that caps the blend range.
     */
    blendParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
    /**
     * An object that combines spatial audio layers.
     */
    spatialMixerDefinitionForDistance: PHASE.PHASESpatialMixerDefinition
    /**
     * Adds a child node that blends below a given value. 
     * @paramLabel value
     * @paramLabel fullGainAtValue
     * @paramLabel fadeCurveType
     * @paramLabel subtree
     */
    addRangeForInputValuesBelow(value: Swift.Double, fullGainAtValue: Swift.Double, fadeCurveType: PHASE.PHASECurveType, subtree: PHASE.PHASESoundEventNodeDefinition): void;
    /**
     * Adds a child node that blends between a given high and low value. 
     * @paramLabel lowValue
     * @paramLabel highValue
     * @paramLabel fullGainAtLowValue
     * @paramLabel fullGainAtHighValue
     * @paramLabel lowFadeCurveType
     * @paramLabel highFadeCurveType
     * @paramLabel subtree
     */
    addRangeForInputValuesBetween(lowValue: Swift.Double, highValue: Swift.Double, fullGainAtLowValue: Swift.Double, fullGainAtHighValue: Swift.Double, lowFadeCurveType: PHASE.PHASECurveType, highFadeCurveType: PHASE.PHASECurveType, subtree: PHASE.PHASESoundEventNodeDefinition): void;
    /**
     * Adds a child node that blends above a given value. 
     * @paramLabel value
     * @paramLabel fullGainAtValue
     * @paramLabel fadeCurveType
     * @paramLabel subtree
     */
    addRangeForInputValuesAbove(value: Swift.Double, fullGainAtValue: Swift.Double, fadeCurveType: PHASE.PHASECurveType, subtree: PHASE.PHASESoundEventNodeDefinition): void;
    /**
     * Adds a child node with an envelope.
     * @paramLabel envelope
     * @paramLabel subtree
     */
    addRange(envelope: PHASE.PHASEEnvelope, subtree: PHASE.PHASESoundEventNodeDefinition): void;
}