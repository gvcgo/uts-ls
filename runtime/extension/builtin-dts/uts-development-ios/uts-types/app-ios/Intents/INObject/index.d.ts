import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INObject extends ObjectiveC.NSObject{
    /**
     * @paramLabel identifier
     * @paramLabel display
     * @paramLabel pronunciationHint
     */
    constructor(identifier: Swift.String, display: Swift.String, pronunciationHint: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel display
     */
    constructor(identifier: Swift.String, display: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel display
     * @paramLabel subtitle
     * @paramLabel image
     */
    constructor(identifier: Swift.String, display: Swift.String, subtitle: Swift.String, image: Intents.INImage);
    /**
     * @paramLabel identifier
     * @paramLabel display
     * @paramLabel pronunciationHint
     * @paramLabel subtitle
     * @paramLabel image
     */
    constructor(identifier: Swift.String, display: Swift.String, pronunciationHint: Swift.String, subtitle: Swift.String, image: Intents.INImage);
    identifier: Swift.String
    displayString: Swift.String
    pronunciationHint: Swift.String
    subtitleString: Swift.String
    displayImage: Intents.INImage
    alternativeSpeakableMatches: Intents.INSpeakableString[]
}