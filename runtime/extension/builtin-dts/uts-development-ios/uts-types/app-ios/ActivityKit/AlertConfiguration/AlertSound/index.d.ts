import * as Swift from 'Swift';
import * as ActivityKit from 'ActivityKit';

export namespace AlertConfiguration{
    export class AlertSound{
        static default: ActivityKit.AlertConfiguration.AlertSound
        /**
         * @paramLabel _
         */
        static named(param1: Swift.String): ActivityKit.AlertConfiguration.AlertSound;
    }
}