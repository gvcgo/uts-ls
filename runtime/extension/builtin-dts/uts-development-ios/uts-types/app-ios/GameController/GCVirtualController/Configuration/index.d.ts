import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';
import * as Swift from 'Swift';

export namespace GCVirtualController{
    /**
     * The configuration of a virtual controller.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * The input elements of a virtual controller.
         */
        elements: Swift.Set<Swift.String>
        constructor();
    }
}