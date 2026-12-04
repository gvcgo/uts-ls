import * as Swift from 'Swift';

export namespace WidgetCenter{
    /**
     * An object that defines keys for accessing information in a userInfo dictionary.
     */
    export class UserInfoKey{
        /**
         * A key you use to access the widget’s kind. The value matches the 
 
property specified in the widget’s configuration.
         */
        static kind: Swift.String
        /**
         * A key you use to access the widget’s family.
         */
        static family: Swift.String
        static activityID: Swift.String
    }
}