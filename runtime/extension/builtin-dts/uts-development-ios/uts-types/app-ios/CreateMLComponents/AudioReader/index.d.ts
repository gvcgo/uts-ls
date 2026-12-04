export * from "./Configuration"
export * from "./MicrophoneAsyncBuffers"
export * from "./AsyncBuffers"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateMLComponents from 'CreateMLComponents';

export class AudioReader{
    configuration: CreateMLComponents.AudioReader.Configuration
    /**
     * @paramLabel configuration
     */
    constructor(configuration: CreateMLComponents.AudioReader.Configuration);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: Foundation.URL, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.AudioReader.AsyncBuffers;
    /**
     * @paramLabel contentsOf
     * @paramLabel configuration
     */
    static read(contentsOf: Foundation.URL, configuration: CreateMLComponents.AudioReader.Configuration): CreateMLComponents.AudioReader.AsyncBuffers;
    /**
     * @paramLabel _
     * @paramLabel configuration
     */
    static read<S>(param1: S, configuration: CreateMLComponents.AudioReader.Configuration): CreateMLComponents.AudioReader.AsyncBuffers[];
    /**
     * @paramLabel _
     * @paramLabel configuration
     */
    static read<S, Annotation>(param1: S, configuration: CreateMLComponents.AudioReader.Configuration): CreateMLComponents.AnnotatedFeature<CreateMLComponents.AudioReader.AsyncBuffers, Annotation>[];
    /**
     * @paramLabel configuration
     */
    static readMicrophone(configuration: CreateMLComponents.AudioReader.Configuration): CreateMLComponents.AudioReader.MicrophoneAsyncBuffers;
}