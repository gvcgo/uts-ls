import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * An object that performs interpolation between values specified at different times (keyframes). 
 */
export class SKKeyframeSequence extends ObjectiveC.NSObject{
    /**
     * Initializes a new keyframe sequence.
     * @paramLabel keyframeValues
     * @paramLabel times
     */
    constructor(keyframeValues: any[], times: Foundation.NSNumber[]);
    /**
     * Initializes a new keyframe sequence.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Initializes a new keyframe sequence.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The number of keyframes in the sequence.
     */
    count(): Swift.Int;
    /**
     * Adds a keyframe to the sequence.
     * @paramLabel _
     * @paramLabel time
     */
    addKeyframeValue(param1: any, time: CoreGraphics.CGFloat): void;
    /**
     * Removes the last value in the sequence.
     */
    removeLastKeyframe(): void;
    /**
     * Removes a keyframe from the sequence.
     * @paramLabel at
     */
    removeKeyframe(at: Swift.Int): void;
    /**
     * Replaces a keyframe in the sequence with a new keyframe.
     * @paramLabel _
     * @paramLabel for
     */
    setKeyframeValue(param1: any, _for: Swift.Int): void;
    /**
     * Changes the time for a specific keyframe.
     * @paramLabel _
     * @paramLabel for
     */
    setKeyframeTime(param1: CoreGraphics.CGFloat, _for: Swift.Int): void;
    /**
     * Replaces a keyframe in the sequence with a new keyframe.
     * @paramLabel _
     * @paramLabel time
     * @paramLabel for
     */
    setKeyframeValue(param1: any, time: CoreGraphics.CGFloat, _for: Swift.Int): void;
    /**
     * Gets the value for a keyframe in the sequence.
     * @paramLabel for
     */
    getKeyframeValue(_for: Swift.Int): any;
    /**
     * Gets the time for a keyframe in the sequence.
     * @paramLabel for
     */
    getKeyframeTime(_for: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Calculates the sample at a particular time.
     * @paramLabel atTime
     */
    sample(atTime: CoreGraphics.CGFloat): any;
    /**
     * The mode used to determine how values for times between the keyframes are calculated.
     */
    interpolationMode: SpriteKit.SKInterpolationMode
    /**
     * The mode used to determine how the keyframe sequence repeats.
     */
    repeatMode: SpriteKit.SKRepeatMode
    /**
     * Initializes a new keyframe sequence.
     */
    constructor();
}