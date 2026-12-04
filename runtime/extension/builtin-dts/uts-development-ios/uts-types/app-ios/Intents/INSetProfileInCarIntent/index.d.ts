import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INSetProfileInCarIntent extends Intents.INIntent{
    profileName: Swift.String
    carName: Intents.INSpeakableString
    constructor();
    profileLabel: Swift.String
    /**
     * @paramLabel profileNumber
     * @paramLabel profileName
     * @paramLabel isDefaultProfile
     * @paramLabel carName
     */
    constructor(profileNumber: Swift.Int, profileName: Swift.String, isDefaultProfile: Swift.Bool, carName: Intents.INSpeakableString);
    /**
     * @paramLabel profileNumber
     * @paramLabel profileName
     * @paramLabel isDefaultProfile
     */
    constructor(profileNumber: Swift.Int, profileName: Swift.String, isDefaultProfile: Swift.Bool);
    /**
     * @paramLabel defaultProfile
     */
    constructor(defaultProfile: Swift.Int);
    /**
     * @paramLabel profileLabel
     */
    constructor(profileLabel: Swift.String);
    /**
     * @paramLabel profileLabel
     * @paramLabel defaultProfile
     */
    constructor(profileLabel: Swift.String, defaultProfile: Swift.Int);
    /**
     * @paramLabel profileLabel
     * @paramLabel isDefaultProfile
     */
    constructor(profileLabel: Swift.String, isDefaultProfile: Swift.Bool);
    /**
     * @paramLabel profileName
     * @paramLabel defaultProfile
     */
    constructor(profileName: Swift.String, defaultProfile: Swift.Int);
    /**
     * @paramLabel profileNumber
     * @paramLabel defaultProfile
     */
    constructor(profileNumber: Swift.Int, defaultProfile: Swift.Int);
    /**
     * @paramLabel profileNumber
     * @paramLabel profileLabel
     */
    constructor(profileNumber: Swift.Int, profileLabel: Swift.String);
    /**
     * @paramLabel profileNumber
     * @paramLabel profileLabel
     * @paramLabel defaultProfile
     */
    constructor(profileNumber: Swift.Int, profileLabel: Swift.String, defaultProfile: Swift.Int);
    /**
     * @paramLabel profileNumber
     * @paramLabel profileLabel
     * @paramLabel isDefaultProfile
     */
    constructor(profileNumber: Swift.Int, profileLabel: Swift.String, isDefaultProfile: Swift.Bool);
    /**
     * @paramLabel profileNumber
     * @paramLabel profileName
     * @paramLabel defaultProfile
     */
    constructor(profileNumber: Swift.Int, profileName: Swift.String, defaultProfile: Swift.Int);
    isDefaultProfile: Swift.Bool
    profileNumber: Swift.Int
}