import Class from '../../../../java/lang/Class';
export default interface InstanceLifeCycleCallbacks {
    onInstanceDestroyed(param0: string): void;
    onInstanceCreated(param0: string): void;
}
