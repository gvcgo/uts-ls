import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that specifies the amount of attenuation distance, the gradual loss in audio intensity, and other characteristics.
 */
export class AVAudioEnvironmentDistanceAttenuationParameters extends ObjectiveC.NSObject{
    /**
     * The distance attenuation model that describes the drop-off in gain as the source moves away from the listener.
     */
    distanceAttenuationModel: AVFAudio.AVAudioEnvironmentDistanceAttenuationModel
    /**
     * The minimum distance at which the node applies attenuation, in meters.
     */
    referenceDistance: Swift.Float
    /**
     * The distance beyond which the node applies no further attenuation, in meters.
     */
    maximumDistance: Swift.Float
    /**
     * A factor that determines the attenuation curve.
     */
    rolloffFactor: Swift.Float
}