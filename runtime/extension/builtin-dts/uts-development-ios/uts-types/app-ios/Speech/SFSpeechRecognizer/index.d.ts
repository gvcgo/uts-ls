import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Speech from 'Speech';
import * as Swift from 'Swift';

/**
 * An object you use to check for the availability of the speech recognition service, and to initiate the speech recognition process.
 */
export class SFSpeechRecognizer extends ObjectiveC.NSObject{
    /**
     * Returns the set of locales that are supported by the speech recognizer.
     */
    static supportedLocales(): Swift.Set<Foundation.Locale>;
    /**
     * Returns your app's current authorization to perform speech recognition.
     */
    static authorizationStatus(): Speech.SFSpeechRecognizerAuthorizationStatus;
    /**
     * Asks the user to allow your app to perform speech recognition. 
     * @paramLabel _
     */
    static requestAuthorization(param1: (param0: (Speech.SFSpeechRecognizerAuthorizationStatus))=> void): void;
    /**
     * Creates a speech recognizer associated with the specified locale.
     */
    constructor();
    /**
     * Creates a speech recognizer associated with the specified locale.
     * @paramLabel locale
     */
    constructor(locale: Foundation.Locale);
    /**
     * A Boolean value that indicates whether the speech recognizer is currently available.
     */
    isAvailable: Swift.Bool
    /**
     * The locale of the speech recognizer.
     */
    locale: Foundation.Locale
    /**
     * A Boolean value that indicates whether the speech recognizer can operate without network access.
     */
    supportsOnDeviceRecognition: Swift.Bool
    /**
     * The delegate object that handles changes to the availability of speech recognition services.
     */
    delegate: Speech.SFSpeechRecognizerDelegate
    /**
     * A hint that indicates the type of speech recognition being requested.
     */
    defaultTaskHint: Speech.SFSpeechRecognitionTaskHint
    /**
     * Recognizes speech from the audio source associated with the specified request, using the specified delegate to manage the results.
     * @paramLabel with
     * @paramLabel resultHandler
     */
    recognitionTask(_with: Speech.SFSpeechRecognitionRequest, resultHandler: (param0: [Speech.SFSpeechRecognitionResult, Error])=> void): Speech.SFSpeechRecognitionTask;
    /**
     * Recognizes speech from the audio source associated with the specified request, using the specified delegate to manage the results.
     * @paramLabel with
     * @paramLabel delegate
     */
    recognitionTask(_with: Speech.SFSpeechRecognitionRequest, delegate: Speech.SFSpeechRecognitionTaskDelegate): Speech.SFSpeechRecognitionTask;
    /**
     * The queue on which to execute recognition task handlers and delegate methods.
     */
    queue: Foundation.OperationQueue
}