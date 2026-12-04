import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlDefaultConfigurationRegister{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static enableLocalProgrammingEnabled: Matter.MTRDoorLockDlDefaultConfigurationRegister
    static keypadInterfaceDefaultAccessEnabled: Matter.MTRDoorLockDlDefaultConfigurationRegister
    static remoteInterfaceDefaultAccessIsEnabled: Matter.MTRDoorLockDlDefaultConfigurationRegister
    static soundEnabled: Matter.MTRDoorLockDlDefaultConfigurationRegister
    static autoRelockTimeSet: Matter.MTRDoorLockDlDefaultConfigurationRegister
    static ledSettingsSet: Matter.MTRDoorLockDlDefaultConfigurationRegister
}