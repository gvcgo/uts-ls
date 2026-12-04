import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An image analysis request that finds and recognizes text in an image.
 */
export class VNRecognizeTextRequest extends Vision.VNImageBasedRequest{
    /**
     * Requests a list of languages that the specified revision recognizes.
     * @paramLabel for
     * @paramLabel revision
     */
    static supportedRecognitionLanguages(_for: Vision.VNRequestTextRecognitionLevel, revision: Swift.Int): Swift.String[];
    /**
     * Requests a list of languages that the specified revision recognizes.
     */
    supportedRecognitionLanguages(): Swift.String[];
    /**
     * An array of languages to detect, in priority order.
     */
    recognitionLanguages: Swift.String[]
    /**
     * An array of strings to supplement the recognized languages at the word-recognition stage.
     */
    customWords: Swift.String[]
    /**
     * A value that determines whether the request prioritizes accuracy or speed in text recognition.
     */
    recognitionLevel: Vision.VNRequestTextRecognitionLevel
    /**
     * A Boolean value that indicates whether the request applies language correction during the recognition process.
     */
    usesLanguageCorrection: Swift.Bool
    automaticallyDetectsLanguage: Swift.Bool
    /**
     * The minimum height, relative to the image height, of the text to recognize.
     */
    minimumTextHeight: Swift.Float
    /**
     * The results of the text recognition request.
     */
    results: Vision.VNRecognizedTextObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}