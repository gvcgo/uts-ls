export * from "./AlertSound"

import * as Swift from 'Swift';
import * as ActivityKit from 'ActivityKit';
import * as Foundation from 'Foundation';

export class AlertConfiguration{
    title: Foundation.LocalizedStringResource
    body: Foundation.LocalizedStringResource
    sound: ActivityKit.AlertConfiguration.AlertSound
    /**
     * @paramLabel title
     * @paramLabel body
     * @paramLabel sound
     */
    constructor(title: Foundation.LocalizedStringResource, body: Foundation.LocalizedStringResource, sound: ActivityKit.AlertConfiguration.AlertSound);
}