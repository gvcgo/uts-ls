import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as CoreVideo from 'CoreVideo';

/**
 * An object that describes the distance to regions of the real world from the plane of the camera.
 */
export class ARDepthData extends ObjectiveC.NSObject{
    /**
     * The estimated distance from the device to its environment, in meters.
     */
    depthMap: CoreVideo.CVPixelBuffer
    /**
     *  The framework’s confidence in the accuracy of the depth-map data.
     */
    confidenceMap: CoreVideo.CVPixelBuffer
    constructor();
}