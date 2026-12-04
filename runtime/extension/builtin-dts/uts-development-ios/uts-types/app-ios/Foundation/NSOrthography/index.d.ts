import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A description of the linguistic content of natural language text, typically used for spelling and grammar checking.
 */
export class NSOrthography extends ObjectiveC.NSObject{
    /**
     * The dominant script for the text.
     */
    dominantScript: Swift.String
    /**
     * A dictionary that maps script tags to arrays of language tags.
     */
    languageMap: 
    /**
     * Creates an orthography object with the specified dominant script and language map.
     * @paramLabel dominantScript
     * @paramLabel languageMap
     */
    constructor(dominantScript: Swift.String, languageMap: );
    /**
     * Creates an orthography object with the specified dominant script and language map.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates an orthography object with the specified dominant script and language map.
     */
    constructor();
    /**
     * Returns the list of languages for the specified script.
     * @paramLabel forScript
     */
    languages(forScript: Swift.String): Swift.String[];
    /**
     * Returns the dominant language for the specified script.
     * @paramLabel forScript
     */
    dominantLanguage(forScript: Swift.String): Swift.String;
    /**
     * The first language in the list of languages for the dominant script.
     */
    dominantLanguage: Swift.String
    /**
     * The scripts appearing as keys in the language map.
     */
    allScripts: Swift.String[]
    /**
     * The languages appearing in values of the language map.
     */
    allLanguages: Swift.String[]
    /**
     * Creates and returns an orthography object with the default language map for the specified language.
     * @paramLabel forLanguage
     */
    static defaultOrthography(forLanguage: Swift.String): NSOrthography;
}