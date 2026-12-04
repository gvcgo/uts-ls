import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';

/**
 * A single render task issued in conjunction with 
.
 */
export class CIRenderTask extends ObjectiveC.NSObject{
    /**
     * Waits until the 
 finishes and returns.
     */
    waitUntilCompleted(): CoreImage.CIRenderInfo;
    constructor();
}