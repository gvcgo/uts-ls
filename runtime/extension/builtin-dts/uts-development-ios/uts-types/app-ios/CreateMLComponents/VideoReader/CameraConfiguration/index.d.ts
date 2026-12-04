export * from "./Resolution"
export * from "./PixelFormat"
export * from "./Position"

import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace VideoReader{
    export class CameraConfiguration{
        cameraPosition: CreateMLComponents.VideoReader.CameraConfiguration.Position
        position: CreateMLComponents.VideoReader.CameraConfiguration.Position
        pixelFormat: CreateMLComponents.VideoReader.CameraConfiguration.PixelFormat
        resolution: CreateMLComponents.VideoReader.CameraConfiguration.Resolution
        frameRate: Swift.Double
        constructor();
        /**
         * @paramLabel position
         * @paramLabel pixelFormat
         * @paramLabel resolution
         * @paramLabel frameRate
         */
        constructor(position: CreateMLComponents.VideoReader.CameraConfiguration.Position, pixelFormat: CreateMLComponents.VideoReader.CameraConfiguration.PixelFormat, resolution: CreateMLComponents.VideoReader.CameraConfiguration.Resolution, frameRate: Swift.Double);
    }
}