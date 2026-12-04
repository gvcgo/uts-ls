import * as Foundation from 'Foundation';

/**
 * An interface that delegates of a stream instance use to handle events on the stream.
 */
export interface StreamDelegate<StreamDelegate> extends NSObjectProtocol{
    /**
     * The delegate receives this message when a given event has occurred on a given stream.
     * @paramLabel _
     * @paramLabel handle
     */
    stream<StreamDelegate>(param1: Foundation.Stream, handle: Foundation.Stream.Event): void;
}