import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AudioPlaybackController{
    entity: RealityKit.Entity
    resource: RealityKit.AudioResource
    completionHandler: (param0: void)=> void
    speed: Swift.Double
    gain: Swift.Double
    /**
     * @paramLabel to
     * @paramLabel duration
     */
    fade(to: Swift.Double, duration: Swift.Double): void;
    reverbSendLevel: Swift.Double
    isPlaying: Swift.Bool
    play(): void;
    pause(): void;
    stop(): void;
    id: Swift.UInt64
}