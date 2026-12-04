import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AnimationPlaybackController{
    entity: RealityKit.Entity
    isPaused: Swift.Bool
    isComplete: Swift.Bool
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    pause(): void;
    resume(): void;
    stop(): void;
    hashValue: Swift.Int
    isValid: Swift.Bool
    isPlaying: Swift.Bool
    isStopped: Swift.Bool
    speed: Swift.Float
    time: Swift.Double
    blendFactor: Swift.Float
    duration: Swift.Double
    clock: AnyObject
}