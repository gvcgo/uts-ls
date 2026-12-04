import * as Swift from 'Swift';
import * as SoundAnalysis from 'SoundAnalysis';

/**
 * An identifier that represents the versions of the framework’s sound classifier.
 */
export class SNClassifierIdentifier{
    /**
     * Creates an identifier for a sound classifier.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Version 1 of the sound classifier.
     */
    static version1: SoundAnalysis.SNClassifierIdentifier
}