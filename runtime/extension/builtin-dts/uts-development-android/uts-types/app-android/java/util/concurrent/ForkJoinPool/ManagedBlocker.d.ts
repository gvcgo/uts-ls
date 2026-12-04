import Class from '../../../../java/lang/Class';
export default interface ManagedBlocker {
    block(): boolean;
    isReleasable(): boolean;
}
