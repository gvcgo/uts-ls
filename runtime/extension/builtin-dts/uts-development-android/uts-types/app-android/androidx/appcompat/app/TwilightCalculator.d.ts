import Class from '../../../java/lang/Class';
export default class TwilightCalculator {
    public static class: Class<TwilightCalculator>;
    public state: number;
    public sunrise: number;
    public sunset: number;
    public static DAY: number;
    public static NIGHT: number;
    public constructor();
    public calculateTwilight(param0: number, param1: number, param2: number): void;
    public static getInstance(): TwilightCalculator;
}
