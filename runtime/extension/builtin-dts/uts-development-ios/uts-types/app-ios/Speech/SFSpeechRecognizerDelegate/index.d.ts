import * as Swift from 'Swift';
import * as Speech from 'Speech';

/**
 * A protocol that you adopt in your objects to track the availability of a speech recognizer.
 */
export interface SFSpeechRecognizerDelegate<SFSpeechRecognizerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the availability of its associated speech recognizer changed.
     * @paramLabel _
     * @paramLabel availabilityDidChange
     */
    speechRecognizer<SFSpeechRecognizerDelegate>(param1: Speech.SFSpeechRecognizer, availabilityDidChange: Swift.Bool): void;
}