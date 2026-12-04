import Class from '../../../java/lang/Class';
export default interface Key<T> {
    getName(): string;
    getValueClass(): Class<any>;
}
