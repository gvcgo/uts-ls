import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A playback coordinator subclass that coordinates the playback of player objects in a connected group.
 */
export class AVPlayerPlaybackCoordinator extends AVFoundation.AVPlaybackCoordinator{
    /**
     * A player that participates in coordinated playback.
     */
    player: AVFoundation.AVPlayer
    /**
     * A delegate object for the playback coordinator.
     */
    delegate: AVFoundation.AVPlayerPlaybackCoordinatorDelegate
}