import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Accessibility from 'Accessibility';
import * as Swift from 'Swift';

export class AXCategoricalDataAxisDescriptor extends ObjectiveC.NSObject{
    categoryOrder: Swift.String[]
    /**
     * @paramLabel title
     * @paramLabel categoryOrder
     */
    constructor(title: Swift.String, categoryOrder: Swift.String[]);
    /**
     * @paramLabel attributedTitle
     * @paramLabel categoryOrder
     */
    constructor(attributedTitle: Foundation.NSAttributedString, categoryOrder: Swift.String[]);
}