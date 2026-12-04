import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * The sound played upon delivery of a notification.
 */
export class UNNotificationSound extends ObjectiveC.NSObject{
    /**
     * Returns an object representing the default sound for notifications.
     */
    static default: UserNotifications.UNNotificationSound
    static defaultRingtone: UserNotifications.UNNotificationSound
    /**
     * The default sound used for critical alerts.
     */
    static defaultCritical: UserNotifications.UNNotificationSound
    /**
     * Creates a sound object that plays the default critical alert sound at the volume you specify.
     * @paramLabel withAudioVolume
     */
    static defaultCriticalSound(withAudioVolume: Swift.Float): UNNotificationSound;
    /**
     * Creates a sound object that represents a custom sound file.
     * @paramLabel named
     */
    constructor(named: UserNotifications.UNNotificationSoundName);
    /**
     * @paramLabel _
     */
    static ringtoneSoundNamed(param1: UserNotifications.UNNotificationSoundName): UNNotificationSound;
    /**
     * Creates a custom sound object for critical alerts with the volume you specify.
     * @paramLabel _
     */
    static criticalSoundNamed(param1: UserNotifications.UNNotificationSoundName): UNNotificationSound;
    /**
     * Creates a custom sound object for critical alerts with the volume you specify.
     * @paramLabel _
     * @paramLabel withAudioVolume
     */
    static criticalSoundNamed(param1: UserNotifications.UNNotificationSoundName, withAudioVolume: Swift.Float): UNNotificationSound;
}