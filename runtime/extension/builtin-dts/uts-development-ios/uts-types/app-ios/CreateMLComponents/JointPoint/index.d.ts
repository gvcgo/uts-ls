import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CreateMLComponents from 'CreateMLComponents';

export class JointPoint{
    key: CreateMLComponents.JointKey
    location: CoreFoundation.CGPoint
    confidence: Swift.Float
    /**
     * @paramLabel _
     * @paramLabel location
     * @paramLabel confidence
     */
    constructor(param1: CreateMLComponents.JointKey, location: CoreFoundation.CGPoint, confidence: Swift.Float);
}