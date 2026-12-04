import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as GameplayKit from 'GameplayKit';

export class GKSCNNodeComponent extends GameplayKit.GKComponent{
    /**
     * @paramLabel node
     */
    constructor(node: SceneKit.SCNNode);
    node: SceneKit.SCNNode
    constructor();
}