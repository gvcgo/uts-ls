export * from "./AsyncFrames"
export * from "./CameraConfiguration"
export * from "./CameraAsyncBuffers"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateMLComponents from 'CreateMLComponents';

export class VideoReader{
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: Foundation.URL, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.VideoReader.AsyncFrames;
    /**
     * @paramLabel contentsOf
     */
    static read(contentsOf: Foundation.URL): CreateMLComponents.VideoReader.AsyncFrames;
    /**
     * @paramLabel _
     */
    static read<S>(param1: S): CreateMLComponents.VideoReader.AsyncFrames[];
    /**
     * @paramLabel _
     */
    static read<S, Annotation>(param1: S): CreateMLComponents.AnnotatedFeature<CreateMLComponents.VideoReader.AsyncFrames, Annotation>[];
    /**
     * @paramLabel configuration
     */
    static readCamera(configuration: CreateMLComponents.VideoReader.CameraConfiguration): CreateMLComponents.VideoReader.CameraAsyncBuffers;
}