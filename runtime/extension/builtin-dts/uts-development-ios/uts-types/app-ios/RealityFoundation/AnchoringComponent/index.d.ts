export * from "./Target"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AnchoringComponent{
    target: RealityKit.AnchoringComponent.Target
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.AnchoringComponent.Target);
}