import * as AVFoundation from 'AVFoundation';
import * as RealityKit from 'RealityKit';

export class VideoMaterial{
    /**
     * @paramLabel avPlayer
     */
    constructor(avPlayer: AVFoundation.AVPlayer);
    avPlayer: AVFoundation.AVPlayer
    controller: RealityKit.VideoPlaybackController
}