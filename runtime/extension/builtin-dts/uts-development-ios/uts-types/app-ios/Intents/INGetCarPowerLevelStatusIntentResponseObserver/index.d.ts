import * as Intents from 'Intents';

export interface INGetCarPowerLevelStatusIntentResponseObserver<INGetCarPowerLevelStatusIntentResponseObserver> extends NSObjectProtocol{
    /**
     * @paramLabel getCarPowerLevelStatus
     */
    didUpdate<INGetCarPowerLevelStatusIntentResponseObserver>(getCarPowerLevelStatus: Intents.INGetCarPowerLevelStatusIntentResponse): void;
}