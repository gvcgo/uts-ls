import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';
import * as AVFoundation from 'AVFoundation';

/**
 * An object used to incorporate Core Animation into a video composition.
 */
export class AVVideoCompositionCoreAnimationTool extends ObjectiveC.NSObject{
    /**
     * Composes the composited video frames with the Core Animation layer.
     * @paramLabel additionalLayer
     * @paramLabel asTrackID
     */
    constructor(additionalLayer: QuartzCore.CALayer, asTrackID: Swift.Int32);
    /**
     * Composes the composited video frames with the Core Animation layer.
     * @paramLabel postProcessingAsVideoLayer
     * @paramLabel in
     */
    constructor(postProcessingAsVideoLayer: QuartzCore.CALayer, _in: QuartzCore.CALayer);
    /**
     * Composes the composited video frames with the Core Animation layer.
     * @paramLabel postProcessingAsVideoLayers
     * @paramLabel in
     */
    constructor(postProcessingAsVideoLayers: QuartzCore.CALayer[], _in: QuartzCore.CALayer);
    /**
     * Composes the composited video frames with the Core Animation layer.
     */
    constructor();
}