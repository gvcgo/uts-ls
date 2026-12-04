export * from "./FamilyRole"

import * as DeviceActivity from 'DeviceActivity';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace DeviceActivityData{
    export class User{
        appleID: Swift.String
        nameComponents: Foundation.PersonNameComponents
        role: DeviceActivity.DeviceActivityData.User.FamilyRole
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}