import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as RealityKit from 'RealityKit';

export interface HasAnchoring<HasAnchoring>{
    anchoring: RealityKit.AnchoringComponent
    anchorIdentifier: Foundation.UUID
    /**
     * @paramLabel _
     * @paramLabel preservingWorldTransform
     */
    reanchor<HasAnchoring>(param1: RealityKit.AnchoringComponent.Target, preservingWorldTransform: Swift.Bool): void;
}