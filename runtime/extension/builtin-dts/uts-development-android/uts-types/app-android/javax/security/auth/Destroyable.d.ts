import Class from '../../../java/lang/Class';
export default interface Destroyable {
    destroy(): void;
    isDestroyed(): boolean;
}
