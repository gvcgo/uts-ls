import Class from '../../java/lang/Class';
export default interface SensorListener {
    onAccuracyChanged(param0: number, param1: number): void;
    onSensorChanged(param0: number, param1: number[]): void;
}
