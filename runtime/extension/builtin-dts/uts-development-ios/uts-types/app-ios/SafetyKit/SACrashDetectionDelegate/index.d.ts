import * as SafetyKit from 'SafetyKit';

export interface SACrashDetectionDelegate<SACrashDetectionDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didDetect
     */
    crashDetectionManager<SACrashDetectionDelegate>(param1: SafetyKit.SACrashDetectionManager, didDetect: SafetyKit.SACrashDetectionEvent): void;
}