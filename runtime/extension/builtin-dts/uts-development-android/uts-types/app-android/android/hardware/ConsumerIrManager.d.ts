import Class from '../../java/lang/Class';
import CarrierFrequencyRange from '../../android/hardware/ConsumerIrManager/CarrierFrequencyRange';
export default class ConsumerIrManager {
    public static class: Class<ConsumerIrManager>;
    public constructor();
    public getCarrierFrequencies(): CarrierFrequencyRange[];
    public transmit(param0: number, param1: number[]): void;
    public hasIrEmitter(): boolean;
}
