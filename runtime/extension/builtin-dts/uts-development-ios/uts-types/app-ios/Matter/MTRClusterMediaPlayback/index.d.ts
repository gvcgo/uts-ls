import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterMediaPlayback extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    play(_with: Matter.MTRMediaPlaybackClusterPlayParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    play(_with: Matter.MTRMediaPlaybackClusterPlayParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    play(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    play(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    pause(_with: Matter.MTRMediaPlaybackClusterPauseParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    pause(_with: Matter.MTRMediaPlaybackClusterPauseParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    pause(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    pause(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stop(_with: Matter.MTRMediaPlaybackClusterStopPlaybackParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    stop(_with: Matter.MTRMediaPlaybackClusterStopPlaybackParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    stop(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    stop(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    startOver(_with: Matter.MTRMediaPlaybackClusterStartOverParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    startOver(_with: Matter.MTRMediaPlaybackClusterStartOverParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    startOver(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    startOver(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    previous(_with: Matter.MTRMediaPlaybackClusterPreviousParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    previous(_with: Matter.MTRMediaPlaybackClusterPreviousParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    previous(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    previous(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    next(_with: Matter.MTRMediaPlaybackClusterNextParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    next(_with: Matter.MTRMediaPlaybackClusterNextParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    next(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    next(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    rewind(_with: Matter.MTRMediaPlaybackClusterRewindParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    rewind(_with: Matter.MTRMediaPlaybackClusterRewindParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    rewind(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    rewind(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    fastForward(_with: Matter.MTRMediaPlaybackClusterFastForwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    fastForward(_with: Matter.MTRMediaPlaybackClusterFastForwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    fastForward(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    fastForward(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    skipForward(_with: Matter.MTRMediaPlaybackClusterSkipForwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    skipForward(_with: Matter.MTRMediaPlaybackClusterSkipForwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    skipBackward(_with: Matter.MTRMediaPlaybackClusterSkipBackwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    skipBackward(_with: Matter.MTRMediaPlaybackClusterSkipBackwardParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    seek(_with: Matter.MTRMediaPlaybackClusterSeekParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    seek(_with: Matter.MTRMediaPlaybackClusterSeekParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeCurrentState(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStartTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDuration(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSampledPosition(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePlaybackSpeed(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSeekRangeEnd(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSeekRangeStart(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}