import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INVocabulary extends ObjectiveC.NSObject{
    static shared(): INVocabulary;
    /**
     * @paramLabel _
     * @paramLabel of
     */
    setVocabularyStrings(param1: Foundation.NSOrderedSet, of: Intents.INVocabularyStringType): void;
    /**
     * @paramLabel _
     * @paramLabel of
     */
    setVocabulary(param1: Foundation.NSOrderedSet, of: Intents.INVocabularyStringType): void;
    removeAllVocabularyStrings(): void;
    constructor();
}