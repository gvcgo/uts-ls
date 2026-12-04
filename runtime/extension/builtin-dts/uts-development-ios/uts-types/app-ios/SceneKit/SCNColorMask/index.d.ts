import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export class SCNColorMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    static red: SceneKit.SCNColorMask
    static green: SceneKit.SCNColorMask
    static blue: SceneKit.SCNColorMask
    static alpha: SceneKit.SCNColorMask
    static all: SceneKit.SCNColorMask
}