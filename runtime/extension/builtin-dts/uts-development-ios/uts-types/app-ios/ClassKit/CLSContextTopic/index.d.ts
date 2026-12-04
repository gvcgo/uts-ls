import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * The areas of study to which contexts may relate.
 */
export class CLSContextTopic{
    /**
     * Initializes a context topic.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Mathematics.
     */
    static math: ClassKit.CLSContextTopic
    /**
     * Science.
     */
    static science: ClassKit.CLSContextTopic
    /**
     * Literacy and writing.
     */
    static literacyAndWriting: ClassKit.CLSContextTopic
    /**
     * Language acquisition.
     */
    static worldLanguage: ClassKit.CLSContextTopic
    /**
     * Social science.
     */
    static socialScience: ClassKit.CLSContextTopic
    /**
     * Computer science and engineering.
     */
    static computerScienceAndEngineering: ClassKit.CLSContextTopic
    /**
     * Arts and music.
     */
    static artsAndMusic: ClassKit.CLSContextTopic
    /**
     * Health and fitness.
     */
    static healthAndFitness: ClassKit.CLSContextTopic
}