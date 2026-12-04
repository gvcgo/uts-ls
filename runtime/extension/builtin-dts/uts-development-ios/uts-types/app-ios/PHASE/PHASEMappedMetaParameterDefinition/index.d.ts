import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A metaparameter that graphs an input value on a set of mathematical curves.
 */
export class PHASEMappedMetaParameterDefinition extends PHASE.PHASENumberMetaParameterDefinition{
    /**
     * Creates a specification for a named metaparameter that the app plots on a graph defined by the given set of curves. 
     * @paramLabel inputMetaParameterDefinition
     * @paramLabel envelope
     * @paramLabel identifier
     */
    constructor(inputMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition, envelope: PHASE.PHASEEnvelope, identifier: Swift.String);
    /**
     * Creates a specification for a named metaparameter that the app plots on a graph defined by the given set of curves. 
     * @paramLabel inputMetaParameterDefinition
     * @paramLabel envelope
     */
    constructor(inputMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition, envelope: PHASE.PHASEEnvelope);
    /**
     * A collection of line segments that curve and connect to form a graph. 
     */
    envelope: PHASE.PHASEEnvelope
    /**
     * A linear input value to plot on a curve.
     */
    inputMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
}