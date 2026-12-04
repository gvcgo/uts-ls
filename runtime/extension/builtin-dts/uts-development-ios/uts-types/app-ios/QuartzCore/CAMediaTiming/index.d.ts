import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * Methods that model a hierarchical timing system, allowing objects to map time between their parent and local time. 
 */
export interface CAMediaTiming<CAMediaTiming>{
    /**
     * Specifies the begin time of the receiver in relation to its parent object, if applicable.
     */
    beginTime: Swift.Double
    /**
     * Specifies the basic duration of the animation, in seconds.
     */
    duration: Swift.Double
    /**
     * Specifies how time is mapped to receiver’s time space from the parent time space. 
     */
    speed: Swift.Float
    /**
     * Specifies an additional time offset in active local time.
     */
    timeOffset: Swift.Double
    /**
     * Determines the number of times the animation will repeat.
     */
    repeatCount: Swift.Float
    /**
     * Determines how many seconds the animation will repeat for.
     */
    repeatDuration: Swift.Double
    /**
     * Determines if the receiver plays in the reverse upon completion.
     */
    autoreverses: Swift.Bool
    /**
     * Determines if the receiver’s presentation is frozen or removed once its active duration has completed.
     */
    fillMode: QuartzCore.CAMediaTimingFillMode
}