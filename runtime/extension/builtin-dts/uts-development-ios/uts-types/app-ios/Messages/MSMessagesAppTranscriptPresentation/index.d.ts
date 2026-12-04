import * as Messages from 'Messages';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A protocol that provides support for displaying live messages in the transcript of the Messages app. 
 */
export interface MSMessagesAppTranscriptPresentation<MSMessagesAppTranscriptPresentation>{
    /**
     * The size of your messages view, given the provided maximum size.
     * @paramLabel _
     */
    contentSizeThatFits<MSMessagesAppTranscriptPresentation>(param1: CoreFoundation.CGSize): CoreFoundation.CGSize;
}