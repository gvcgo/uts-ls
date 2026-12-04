import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

export namespace PHASEShape{
    /**
     * An object that describes the characteristics of a physical surface.
     */
    export class Element extends ObjectiveC.NSObject{
        /**
         * A surface characteristic that determines the acoustic properties of an object. 
         */
        material: PHASE.PHASEMaterial
    }
}