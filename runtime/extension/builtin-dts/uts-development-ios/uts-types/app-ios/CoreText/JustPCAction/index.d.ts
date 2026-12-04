import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class JustPCAction{
    constructor();
    /**
     * @paramLabel actionCount
     * @paramLabel actions
     */
    constructor(actionCount: Swift.UInt32, actions: (CoreText.JustPCActionSubrecord));
}