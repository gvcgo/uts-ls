export * from "./Element"

import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as PHASE from 'PHASE';

/**
 * A collection of points that connect to form a 3D volume.
 */
export class PHASEShape extends ObjectiveC.NSObject{
    /**
     * Creates an object of a specific material that the given geometric data shapes. 
     * @paramLabel engine
     * @paramLabel mesh
     */
    constructor(engine: PHASE.PHASEEngine, mesh: ModelIO.MDLMesh);
    /**
     * Creates an object of a specific material that the given geometric data shapes. 
     * @paramLabel engine
     * @paramLabel mesh
     * @paramLabel materials
     */
    constructor(engine: PHASE.PHASEEngine, mesh: ModelIO.MDLMesh, materials: PHASE.PHASEMaterial[]);
    /**
     * An array of objects that collectively describe the physical characteristics of a surface.
     */
    elements: PHASE.PHASEShape.Element[]
}