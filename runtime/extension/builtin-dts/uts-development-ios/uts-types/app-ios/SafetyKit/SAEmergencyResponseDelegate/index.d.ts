import * as SafetyKit from 'SafetyKit';

export interface SAEmergencyResponseDelegate<SAEmergencyResponseDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didUpdateVoiceCallStatus
     */
    emergencyResponseManager<SAEmergencyResponseDelegate>(param1: SafetyKit.SAEmergencyResponseManager, didUpdateVoiceCallStatus: SafetyKit.SAEmergencyResponseManager.VoiceCallStatus): void;
}