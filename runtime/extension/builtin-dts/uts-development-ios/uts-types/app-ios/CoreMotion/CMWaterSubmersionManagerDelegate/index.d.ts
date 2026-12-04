import * as CoreMotion from 'CoreMotion';

export interface CMWaterSubmersionManagerDelegate<CMWaterSubmersionManagerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     */
    manager<CMWaterSubmersionManagerDelegate>(param1: CoreMotion.CMWaterSubmersionManager, didUpdate: CoreMotion.CMWaterSubmersionEvent): void;
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     */
    manager<CMWaterSubmersionManagerDelegate>(param1: CoreMotion.CMWaterSubmersionManager, didUpdate: CoreMotion.CMWaterSubmersionMeasurement): void;
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     */
    manager<CMWaterSubmersionManagerDelegate>(param1: CoreMotion.CMWaterSubmersionManager, didUpdate: CoreMotion.CMWaterTemperature): void;
    /**
     * @paramLabel _
     * @paramLabel errorOccurred
     */
    manager<CMWaterSubmersionManagerDelegate>(param1: CoreMotion.CMWaterSubmersionManager, errorOccurred: Error): void;
}