import Class from '../../../java/lang/Class';
export default interface Animatable {
    start(): void;
    isRunning(): boolean;
    stop(): void;
}
