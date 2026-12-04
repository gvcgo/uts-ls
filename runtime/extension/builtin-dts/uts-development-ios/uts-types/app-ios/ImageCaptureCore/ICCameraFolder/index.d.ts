import * as ObjectiveC from 'ObjectiveC';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An object that represents a folder on a camera.
 */
export class ICCameraFolder extends ImageCaptureCore.ICCameraItem{
    /**
     * A list of items that this folder contains.
     */
    contents: ImageCaptureCore.ICCameraItem[]
    constructor();
}