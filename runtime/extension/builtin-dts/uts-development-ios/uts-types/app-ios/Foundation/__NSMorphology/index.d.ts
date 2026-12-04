import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class __NSMorphology extends ObjectiveC.NSObject{
    /**
     * @paramLabel forLanguage
     */
    customPronoun(forLanguage: Swift.String): Foundation.__NSMorphologyCustomPronoun;
    /**
     * @paramLabel _
     * @paramLabel forLanguage
     */
    setCustomPronoun(param1: Foundation.__NSMorphologyCustomPronoun, forLanguage: Swift.String): void;
    isUnspecified: Swift.Bool
    static user: Foundation.__NSMorphology
}