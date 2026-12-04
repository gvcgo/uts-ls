import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export class JointTransforms{
    constructor();
    /**
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: RealityKit.Transform[]);
    /**
     * @paramLabel _
     */
    constructor<S>(param1: S);
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    /**
     * @paramLabel before
     */
    index(before: Swift.Int): Swift.Int;
}