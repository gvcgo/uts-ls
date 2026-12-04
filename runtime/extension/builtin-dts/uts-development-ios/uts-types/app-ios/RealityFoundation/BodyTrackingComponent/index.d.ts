export * from "./Target"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class BodyTrackingComponent{
    target: RealityKit.BodyTrackingComponent.Target
    isPaused: Swift.Bool
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.BodyTrackingComponent.Target);
}