import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Speech from 'Speech';

/**
 * A request to recognize speech in a recorded audio file.
 */
export class SFSpeechURLRecognitionRequest extends Speech.SFSpeechRecognitionRequest{
    /**
     * Creates a speech recognition request, initialized with the specified URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * The URL of the audio file.
     */
    url: Foundation.URL
}