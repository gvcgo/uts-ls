export * from "./Importance"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Accessibility from 'Accessibility';

export class AXCustomContent extends ObjectiveC.NSObject{
    /**
     * @paramLabel label
     * @paramLabel value
     */
    constructor(label: Swift.String, value: Swift.String);
    /**
     * @paramLabel attributedLabel
     * @paramLabel attributedValue
     */
    constructor(attributedLabel: Foundation.NSAttributedString, attributedValue: Foundation.NSAttributedString);
    label: Swift.String
    attributedLabel: Foundation.NSAttributedString
    value: Swift.String
    attributedValue: Foundation.NSAttributedString
    importance: Accessibility.AXCustomContent.Importance
}